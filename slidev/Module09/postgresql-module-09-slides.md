---
theme: default
title: PostgreSQL Replication and High Availability
info: Module 09 - replication, failover, Patroni and split-brain prevention
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Replication and High Availability

Module 09 · Replication, failover, Patroni and split-brain prevention

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Maintain standbys, stream WAL, replicate selected tables, monitor replication and move roles safely.

Also: Patroni, etcd, HAProxy, PgBouncer and Keepalived.

Lab: at least two disposable instances. Never test forced failover or split-brain on production.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Fundamentals
2. Physical streaming replication
3. Synchronous replication
4. Slots and lag
5. Cascading and logical replication

</div>
<div>

6. Failures
7. Switchover and failover
8. Patroni and etcd
9. Connection layer
10. HA design, split-brain, labs

</div>
</div>

---
layout: section
---

# 1. Fundamentals

---

# Why replicate

<div class="grid grid-cols-2 gap-8">
<div>

- High availability
- Disaster recovery
- Read scaling
- Geographic distribution

</div>
<div>

- Reporting
- Data integration and CDC
- Maintenance with less downtime

</div>
</div>

**Not a backup:** deletes and bad changes replicate too. Keep independent backups and PITR.

---

# Models

| Model | Unit | Use |
|---|---|---|
| Physical | Whole cluster, from WAL | HA and DR |
| Logical | Row changes of published tables | Selective, integration, upgrades |
| Streaming | WAL transport | Keeps a physical standby current |
| Archive-based | WAL files | DR and PITR |

---

# Vocabulary

| Term | Meaning |
|---|---|
| WAL sender / receiver | Processes that send and receive WAL |
| Replay | Applying WAL on a standby |
| Slot | Records the WAL a consumer still needs |
| Lag | How far a standby is behind |
| Promotion | Standby becomes writable |
| Timeline | WAL history branch |

---
layout: section
---

# 2. Physical replication

---

# Topology

```mermaid {scale: 0.85}
flowchart LR
  A[Applications] --> P[Primary: read and write]
  P -->|WAL stream| S1[Standby 1: read-only]
  P -->|WAL stream| S2[Standby 2: read-only]
```

- Copies the **whole** cluster
- Same major version, compatible platform
- Not selective by table

---

# Primary configuration

```ini
listen_addresses = '*'        # restrict with pg_hba and firewall
wal_level = replica
max_wal_senders = 10
max_replication_slots = 10
wal_log_hints = on            # or data checksums: needed by pg_rewind
```

```sql
CREATE ROLE replicator WITH LOGIN REPLICATION PASSWORD 'use-a-strong-secret';
SELECT pg_create_physical_replication_slot('standby_a_slot');
```

```ini
# pg_hba.conf
hostssl  replication  replicator  10.20.30.0/24  scram-sha-256
```

---

# Build the standby

```bash
pg_basebackup -h primary.example.internal -p 5432 \
  -U replicator -D "$PGDATA" -Fp -Xs -P -R \
  -S standby_a_slot -c fast
```

- Target directory must be empty
- `-R` writes `standby.signal` and `primary_conninfo`
- `-S` uses the slot
- Without `-c fast` it waits for a spread checkpoint, which can take minutes
- Keep the password in `.pgpass`

---

# Name the standby

```ini
primary_conninfo = 'host=primary.example.internal port=5432
  user=replicator application_name=standby_a'   # one line
primary_slot_name = 'standby_a_slot'
```

- `-R` does **not** set `application_name`: the standby shows as `walreceiver`
- Settings such as `max_connections` must be at least as high as on the primary
- `cluster_name` also supplies the name if none is given

---

# Verify

```sql
-- standby
SELECT pg_is_in_recovery();              -- t
SELECT status, written_lsn, flushed_lsn, latest_end_time
FROM pg_stat_wal_receiver;

-- primary
SELECT application_name, client_addr, state, sync_state,
       sent_lsn, write_lsn, flush_lsn, replay_lsn
FROM pg_stat_replication;
```

---

# Streaming flow

```mermaid {scale: 0.9}
flowchart LR
  A[Primary WAL] --> B[WAL sender] --> C[WAL receiver] --> D[Standby WAL] --> E[Replay]
```

- Faster than waiting for archived segments
- `restore_command` can complement it when WAL is no longer on the primary
- It must never report success without delivering the file

---

# Hot standby and conflicts

```sql
SHOW hot_standby;
SHOW max_standby_streaming_delay;
SHOW hot_standby_feedback;
```

- Standbys can serve read-only queries, possibly stale
- Long queries may be cancelled so replay can continue
- `hot_standby_feedback` reduces cancels but can bloat the primary

---

# Failure domains

- Separate hosts, racks, power, storage, zones and network paths
- A replica on shared storage may fail with the primary
- A remote standby protects against site loss: plan bandwidth, lag, promotion and client redirect

---
layout: section
---

# 3. Synchronous replication

---

# Asynchronous

- Commit does not wait for a standby
- Lower latency, less dependency on the network
- If the primary dies, recent commits may be missing on the standby
- Document the RPO and monitor lag

---

# Configure synchronous

```ini
synchronous_standby_names = 'FIRST 1 (standby_a, standby_b)'
# priority: the first available in the list
# quorum:   'ANY 1 (standby_a, standby_b)'
```

- Names match the standby `application_name`
- Check `sync_state`: `sync`, `potential`, `quorum` or `async`
- Two candidates avoid blocking when one is down

---

# synchronous_commit

| Value | COMMIT waits for |
|---|---|
| `off` | Nothing |
| `local` | Local flush |
| `remote_write` | Standby wrote to its OS |
| `on` | Standby flushed to disk |
| `remote_apply` | Standby replayed it (visible to readers) |

Standby waits apply only when `synchronous_standby_names` is set.

---

# When the standby is gone

- Commits **wait**
- `statement_timeout` does not end the wait
- The row is already committed locally but not yet visible
- Cancelling gives a warning and the row **stays** committed
- An application must not treat that as a rollback

```text
WARNING:  canceling wait for synchronous replication due to user request
DETAIL:  The transaction has already committed locally, but might not
         have been replicated to the standby.
```

---

# Trade-offs

| Benefit | Cost |
|---|---|
| Less loss of acknowledged commits | Higher commit latency |
| Read-after-write with `remote_apply` | Extra replay delay |
| Explicit durability policy | Writes can block |

Decide in advance whether writes should block or continue.

---
layout: section
---

# 4. Slots and lag

---

# Slots

```sql
SELECT slot_name, slot_type, active, restart_lsn,
       confirmed_flush_lsn, wal_status, safe_wal_size
FROM pg_replication_slots;
```

- Keep WAL until the consumer advances
- An idle slot can fill the primary's disk
- Never drop a slot before identifying its consumer

---

# Limit retention

```ini
max_slot_wal_keep_size = '20GB'    # illustrative
```

- Protects the disk
- A consumer past the limit loses its WAL and must be rebuilt
- Alert on inactivity and retained bytes
- PostgreSQL 18 adds `idle_replication_slot_timeout`

---

# Sender and receiver capacity

```sql
SHOW max_wal_senders;
SHOW max_replication_slots;
SHOW wal_level;
```

Count physical standbys, logical subscriptions, base backups and headroom.

Check: DNS, network, firewall, `pg_hba.conf`, credentials, TLS, slot, WAL availability, both logs.

---

# Lag on the primary

```sql
SELECT application_name, state, sync_state,
       pg_size_pretty(pg_wal_lsn_diff(
         pg_current_wal_lsn(), replay_lsn)) AS replay_behind,
       write_lag, flush_lag, replay_lag
FROM pg_stat_replication;
```

- Compare with the **current** LSN: `sent_lsn` misses WAL not yet sent
- Lag intervals can be `NULL` when idle

---

# Lag on the standby

```sql
SELECT pg_last_wal_receive_lsn()  AS receive_lsn,
       pg_last_wal_replay_lsn()   AS replay_lsn,
       pg_last_xact_replay_timestamp() AS last_replay;

SELECT pg_size_pretty(pg_wal_lsn_diff(
  pg_last_wal_receive_lsn(), pg_last_wal_replay_lsn()));
```

Time since last replay grows when the primary is idle. A disconnected standby can show zero receive-to-replay distance.

---

# Causes and alerts

<div class="grid grid-cols-2 gap-8">
<div>

## Causes

- Network
- Standby CPU or I/O
- Large transactions, heavy WAL
- Long standby queries
- Interruptions

</div>
<div>

## Alert on

- Disconnected standby
- Send, write, flush, replay lag
- Byte distance
- Slot retention
- Disk pressure

</div>
</div>

Set thresholds from service objectives.

---
layout: section
---

# 5. Cascading and logical

---

# Cascading replication

```mermaid {scale: 0.85}
flowchart LR
  P[Primary] --> A[Standby A]
  A --> B[Standby B]
  A --> C[Standby C]
```

- Less load on the primary; good for remote sites
- More latency; A's failure affects B and C
- Point downstream `primary_conninfo` at A; monitor every hop
- Cascaded replication is asynchronous

---

# Logical replication

- Publishes row changes of chosen tables
- Subscriber is writable: conflicts are possible
- Needs `wal_level = logical` on the publisher (restart)
- UPDATE and DELETE need a replica identity, usually the primary key
- Schemas and types must be compatible

---

# Capacity settings

```ini
wal_level = logical
max_replication_slots = 10
max_wal_senders = 10
max_logical_replication_workers = 10
max_worker_processes = 20
```

Illustrative. Allow for physical replicas, subscriptions, sync workers and parallel queries.

---

# Grant access on the publisher

```ini
# pg_hba.conf: the database name, not "replication"
hostssl  appdb  replicator  10.20.30.0/24  scram-sha-256
```

```sql
GRANT SELECT ON public.customers, public.orders TO replicator;
```

- The `replication` rule covers physical replication only
- `REPLICATION` does not let the role read tables: the initial copy fails with `permission denied`
- The role also needs `CONNECT` and schema `USAGE`

---

# Publications

```sql
CREATE PUBLICATION app_publication
FOR TABLE public.customers, public.orders;

CREATE PUBLICATION app_changes
FOR TABLE public.orders WITH (publish = 'insert, update, delete');

ALTER PUBLICATION app_publication ADD TABLE public.products;
ALTER PUBLICATION app_publication DROP TABLE public.products;

SELECT * FROM pg_publication_tables;
```

`FOR ALL TABLES` needs superuser.

---

# Subscriptions

```sql
CREATE SUBSCRIPTION app_subscription
CONNECTION 'host=publisher.example.internal port=5432
            dbname=appdb user=replicator'   -- password in .pgpass
PUBLICATION app_publication;

SELECT * FROM pg_stat_subscription;
ALTER SUBSCRIPTION app_subscription REFRESH PUBLICATION;
```

- Creates a slot on the publisher and copies existing rows
- Run `REFRESH PUBLICATION` after adding tables

---

# Disable and drop

```sql
ALTER SUBSCRIPTION app_subscription DISABLE;
ALTER SUBSCRIPTION app_subscription ENABLE;
DROP SUBSCRIPTION app_subscription;
```

- A disabled subscription's slot keeps holding WAL
- Drop normally removes the remote slot: the publisher must be reachable

---

# What is not copied

- DDL
- Roles and permissions
- Server configuration
- Large objects
- **Sequence values** (PostgreSQL 18 and older)

After a cutover, an insert on the subscriber can fail:

```text
ERROR:  duplicate key value violates unique constraint "orders_pkey"
```

Advance the sequences before writing.

---

# PostgreSQL 19 changes

- Sequences: publish with `FOR ALL SEQUENCES`
- Values sync on request, not continuously: `ALTER SUBSCRIPTION ... REFRESH SEQUENCES` before cutover
- `wal_level = replica` can raise itself to logical when needed
- `FOR ALL TABLES ... EXCEPT` excludes tables
- `WAIT` lets a standby wait for an LSN (read-your-writes)

Check the release notes for your versions.

---

# Schema changes

- Added column: apply on the **subscriber first**, then the publisher
- A missing column stops the apply worker
- Fix the schema and apply resumes
- Do not skip transactions blindly: data diverges silently

---

# Logical slots and failover

- Before PostgreSQL 17, logical slots do not follow a physical failover
- PostgreSQL 17+: `failover = true` on the subscription and slot synchronization to the standby
- Test subscriber reconnection after every switchover design change

---
layout: section
---

# 6. Failures

---

# Common causes

<div class="grid grid-cols-2 gap-8">
<div>

- Authentication, TLS
- Network, DNS, routing
- No free WAL sender
- Missing or invalid slot

</div>
<div>

- WAL no longer available
- Full disks
- Recovery errors
- Logical apply conflicts

</div>
</div>

---

# First diagnostics

```sql
SELECT * FROM pg_stat_replication;    -- primary
SELECT * FROM pg_replication_slots;
SELECT * FROM pg_stat_archiver;
SELECT pg_is_in_recovery();           -- standby
SELECT * FROM pg_stat_wal_receiver;
```

```bash
df -hT; free -h; uptime; ss -tnp
```

Read the logs on both sides.

---

# Incident sequence

1. Identify roles
2. Is the primary healthy and writable?
3. Network and authentication
4. Sender and receiver
5. Slot and WAL
6. Storage and resources
7. Logs
8. Choose a documented path
9. Validate replication
10. Check application consistency

Missing WAL: restore from the archive, or rebuild from a new base backup.

---
layout: section
---

# 7. Switchover and failover

---

# Difference

| Failover | Switchover |
|---|---|
| Unplanned | Planned |
| Old primary may be down | Old primary is healthy |
| Assess data loss | Wait for catch-up |
| Fence first | Coordinate writes |
| Rejoin or rebuild | Old primary becomes standby |

---

# Planned switchover

1. Confirm both nodes are healthy
2. Stop application writes
3. **Stop the old primary cleanly**
4. Confirm the standby has replayed all WAL
5. Promote the standby
6. Redirect clients
7. Validate writes
8. Rejoin the old primary as a standby
9. Check replication and monitoring
10. Record the topology

Promoting does not stop the old primary. With an HA manager, use its switchover.

---

# Promote

```sql
SELECT pg_promote();          -- superuser, or granted EXECUTE
SELECT pg_is_in_recovery();   -- f
```

```bash
pg_ctl promote -D "$PGDATA"      # the alternative: use one
```

**Never** promote while another primary can still accept writes.

---

# Rejoin with pg_rewind

```bash
pg_ctl -D "$PGDATA" stop -m fast          # old primary
pg_rewind -D "$PGDATA" -R \
  --source-server="host=new-primary user=postgres dbname=postgres"
```

- Needs `wal_log_hints` or data checksums **beforehand**
- Needs WAL back to the divergence point: `wal_keep_size`, slot or archive (`-c`)
- It can copy configuration from the source: check port, names and `primary_conninfo`
- Writes made only on the old primary are **discarded**
- Otherwise take a new base backup

---

# Automatic failover

- A manager detects failure and promotes an eligible standby
- Needs consensus, routing and **fencing**
- A node one monitor cannot reach may still serve clients
- Define: detection, candidates, data-loss policy, quorum, fencing, rejoin, manual override

---
layout: section
---

# 8. Patroni and etcd

---

# Architecture

```mermaid {scale: 0.9}
flowchart TD
  L[HAProxy] --> A[Patroni and PostgreSQL A]
  L --> B[Patroni and PostgreSQL B]
  A --> E[(etcd cluster)]
  B --> E
```

Patroni runs on every database node and keeps the leader lock in the DCS.

---
zoom: 0.9
---

# Configuration sketch

```yaml
scope: pg-ha
name: pg-node-a
restapi:
  listen: 0.0.0.0:8008
  connect_address: 10.20.30.11:8008
etcd3:
  hosts: [10.20.30.21:2379, 10.20.30.22:2379, 10.20.30.23:2379]
postgresql:
  listen: 0.0.0.0:5432
  connect_address: 10.20.30.11:5432
  data_dir: /var/lib/postgresql/data
  authentication:
    replication: {username: replicator, password: REPLACE_WITH_SECRET}
    superuser:   {username: postgres,   password: REPLACE_WITH_SECRET}
```

Not complete: add bootstrap, timing and security settings.

---

# patronictl

```bash
patronictl -c /etc/patroni/patroni.yml list
patronictl -c /etc/patroni/patroni.yml topology
patronictl -c /etc/patroni/patroni.yml history
patronictl -c /etc/patroni/patroni.yml switchover
patronictl -c /etc/patroni/patroni.yml failover
```

- Check leader, candidate lag, sync mode and routing first
- `pause` disables automatic failover for maintenance
- Never promote behind Patroni's back

---

# Operating Patroni

- Protect the REST API and DCS credentials
- Monitor leader changes and lag
- Version-control the configuration
- Test failover and rejoin
- Use a **watchdog** for stronger fencing
- Keep independent backups

---

# etcd and quorum

| Voting members | Quorum | Tolerated failures |
|---|---|---|
| 3 | 2 | 1 |
| 5 | 3 | 2 |

```bash
etcdctl endpoint health
etcdctl endpoint status --write-out=table
etcdctl member list
```

Use TLS, restrict access, back up, watch disk latency.

---

# When the DCS is lost

- Without quorum no safe leader decision is possible
- By default Patroni **demotes** the primary if it cannot renew the leader lock: writes stop
- `failsafe_mode` can keep it writable if it reaches all members
- Do not force quorum or delete DCS keys as a shortcut

---
layout: section
---

# 9. Connection layer

---
zoom: 0.9
---

# HAProxy

```ini
defaults
    mode tcp
    timeout connect 5s
    timeout client 30m
    timeout server 30m
frontend postgres_write
    bind *:5000
    default_backend postgres_primary
backend postgres_primary
    option httpchk GET /primary
    http-check expect status 200
    default-server inter 3s fall 3 rise 2 on-marked-down shutdown-sessions
    server pg1 10.20.30.11:5432 check port 8008
    server pg2 10.20.30.12:5432 check port 8008
    server pg3 10.20.30.13:5432 check port 8008
```

---

# Routing and monitoring

- Patroni endpoints: `/primary`, `/replica`, `/health`
- Use a separate backend for read-only traffic; consider lag
- HAProxy elects no leader and replicates nothing
- Watch server state, sessions, queues, check failures
- Secure the stats page

---
zoom: 0.9
---

# PgBouncer

```ini
[databases]
appdb = host=127.0.0.1 port=5000 dbname=appdb
[pgbouncer]
listen_addr = 0.0.0.0
listen_port = 6432
auth_type = scram-sha-256
auth_file = /etc/pgbouncer/userlist.txt
admin_users = pgbouncer_admin
pool_mode = transaction
max_client_conn = 1000
default_pool_size = 50
```

Add TLS and timeouts. Clients authenticate against `auth_file` or `auth_query`.

---

# Pooling modes

| Mode | Server connection held for |
|---|---|
| Session | The client session |
| Transaction | One transaction |
| Statement | One statement |

Transaction mode affects session state, temporary tables and session advisory locks. Protocol-level prepared statements need PgBouncer 1.21+ and `max_prepared_statements`.

---

# PgBouncer console

```bash
psql -p 6432 -U pgbouncer_admin pgbouncer
```

```sql
SHOW POOLS;
SHOW STATS;
SHOW CLIENTS;
SHOW SERVERS;
```

Watch waiting clients, saturation and latency.

---

# Keepalived

```mermaid {scale: 0.8}
flowchart TD
  A[Applications] --> V[Virtual IP]
  V --> L1[LB-A: active]
  V -.-> L2[LB-B: standby]
```

- VRRP moves the IP between load balancers
- Check network support, firewall, router ID, priority, failback
- Track that HAProxy can really serve
- **Not** database fencing

---
layout: section
---

# 10. HA design and labs

---

# Reference path

```mermaid {scale: 0.9}
flowchart LR
  A[Applications] --> P[PgBouncer] --> V[Virtual IP] --> H[HAProxy pair] --> D[Current primary]
```

One common layout. PgBouncer may instead sit behind HAProxy or on each database node; draw **one** path and document it.

Patroni and etcd decide which node is primary.

---
zoom: 0.9
---

# Responsibilities

| Component | Job |
|---|---|
| PostgreSQL | Database and replication |
| Patroni | Roles and failover |
| etcd | Consensus |
| HAProxy | Routing |
| PgBouncer | Pooling |
| Keepalived | Virtual IP |
| Prometheus, Grafana | Monitoring |
| Backup system | Independent recovery |

---

# Three-node example

- 3 PostgreSQL nodes with Patroni
- 3 etcd members
- 2 HAProxy nodes with a Keepalived VIP
- Redundant PgBouncer
- Independent backups and monitoring
- Spread across failure domains

Local HA is not site-level DR.

---

# RPO, RTO and capacity

- Synchronous replication lowers data loss, not necessarily downtime
- RTO includes detection, promotion, routing and reconnection
- Size survivors for the failover load
- Plan network, IOPS, WAL retention, pool size and restore speed

---

# Split-brain

<div class="grid grid-cols-2 gap-8">
<div>

## Causes

- Network partition
- Manual promotion
- Old primary restarted
- Bad routing
- Two HA managers
- Force operations

</div>
<div>

## Prevention

- One HA manager
- DCS with quorum
- Fence the old primary
- Restrict promotion
- Check role before routing
- Test partitions

</div>
</div>

---

# If two nodes are writable

1. Stop writes at the routing layer
2. Identify real roles
3. Isolate the wrong node
4. Preserve logs and WAL
5. Choose the authoritative history
6. Never merge by copying files
7. Rewind or rebuild
8. Validate
9. Restore traffic
10. Review the root cause

---
zoom: 0.85
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Physical replication | 9 | Diagnose a failure |
| 2 | Asynchronous | 10 | Switchover |
| 3 | Synchronous | 11 | Patroni cluster |
| 4 | Slots | 12 | Patroni failover |
| 5 | Lag | 13 | HAProxy and Keepalived |
| 6 | Logical | 14 | PgBouncer |
| 7 | Schema change | 15 | Split-brain tabletop |
| 8 | Cascading |  |  |

Lab 10: stop the old primary **before** promoting.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Failure domains separated
- Authentication and TLS
- Slots and lag monitored
- Replica identity, DDL and sequences
- Recovery tested

</div>
<div>

- Fencing tested
- Rejoin tested
- Routing and reconnect tested
- DCS secured and backed up
- Backups independent

</div>
</div>

---

# What you must master

- Physical versus logical
- Sync and async trade-offs
- Slots and lag
- Safe switchover and failover
- Patroni, etcd, HAProxy, PgBouncer, Keepalived
- Preventing split-brain

Suggested effort: **18–23 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 10

## Performance Tuning and Query Optimization

[PostgreSQL documentation](https://www.postgresql.org/docs/)
