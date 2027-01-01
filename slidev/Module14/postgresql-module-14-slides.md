---
theme: default
title: PostgreSQL Connection Pooling and Load Balancing
info: Module 14 - pooling, PgBouncer, HAProxy and read/write routing
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Connection Pooling and Load Balancing

Module 14 · pooling, PgBouncer, HAProxy and read/write routing

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Handle client connections safely: pool them, balance them and route them.

Do not send writes to a standby, or consistency-sensitive reads to a lagging replica.

Lab: a disposable primary and standby. No routing or failover tests on production.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Connection architecture
2. Connection limits
3. Pooling concepts
4. PgBouncer
5. Pool modes
6. Pool configuration

</div>
<div>

7. HAProxy
8. Read/write routing
9. Read replicas
10. Monitoring
11. Tuning and high availability
12. Labs

</div>
</div>

---
layout: section
---

# 1. Connection architecture

---

# One backend per connection

```mermaid {scale: 0.9}
graph LR
  A[Client] -->|TCP or socket| B[Listener]
  B --> C[Backend process]
  C --> D[Shared buffers, WAL, storage]
```

- Each connection uses memory, a process and file descriptors
- `work_mem` is per operation: `max_connections × work_mem` is not a memory estimate

---

# Direct and pooled

```mermaid {scale: 1.0}
graph LR
  A[Many clients] --> P[PgBouncer]
  P -->|few server connections| D[(PostgreSQL)]
```

Without a pooler, every application connection takes a backend. That is fine when connection counts are small and controlled.

---
layout: section
---

# 2. Connection limits

---

# Server settings

```sql
SHOW max_connections;
SHOW superuser_reserved_connections;
SHOW reserved_connections;        -- 16+
```

Reserved slots keep administrators able to get in when the server is full.

---

# Usage against the limit

```sql
SELECT count(*) AS client_connections,
       current_setting('max_connections')::int AS max_connections,
       round(100.0 * count(*) /
             current_setting('max_connections')::int, 2) AS usage_percent
FROM pg_stat_activity
WHERE backend_type = 'client backend';
```

Without the filter, background processes are counted too: 6 rows for 1 client in the lab.

---

# Who is connected

```sql
SELECT application_name, usename, datname, state, count(*)
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3, 4
ORDER BY 5 DESC;
```

---

# Role and database limits

```sql
ALTER ROLE app_login CONNECTION LIMIT 50;
ALTER DATABASE appdb CONNECTION LIMIT 100;
```

- The pooler's server connections count against these limits
- Keep them at or above the pool sizes that use the role
- Below that, PgBouncer logs `too many connections for role` and the client waits
- Superusers are not limited this way

---

# Do not just raise max_connections

It adds pressure and makes no query faster. Check first:

<div class="grid grid-cols-2 gap-8">
<div>

- Backend memory
- Query concurrency
- CPU and context switching
- Lock contention

</div>
<div>

- Connection leaks
- Pool configuration
- Reserved admin access
- It needs a restart

</div>
</div>

---
layout: section
---

# 3. Pooling concepts

---

# Benefits and limits

<div class="grid grid-cols-2 gap-8">
<div>

## Helps with

- Connection churn
- Server connection count
- Client bursts
- Queueing and limits

</div>
<div>

## Does not fix

- Bad plans, missing indexes
- Slow storage, CPU-heavy SQL
- Lock contention
- Long transactions, replication lag

</div>
</div>

---

# Sizing principles

- Size from concurrent **database work**, not the number of web workers
- Consider transaction duration, CPU, memory and I/O
- Include admin and monitoring connections
- Too large: contention. Too small: queueing
- A smaller pool can raise throughput

---
layout: section
---

# 4. PgBouncer

---

# Install

```bash
sudo apt update && sudo apt install pgbouncer    # Debian/Ubuntu
sudo dnf install pgbouncer                       # RHEL family
pgbouncer --version
sudo systemctl enable --now pgbouncer
sudo journalctl -u pgbouncer -n 100
```

Files: `pgbouncer.ini` and an authentication source such as `userlist.txt`.

---

# Keep it patched

PgBouncer 1.26.2 (December 2026) is a security release, and the project advises all users to upgrade.

Ubuntu 24.04 packages 1.22.0. Check which fixes your package includes, or use the PGDG repository.

[Changelog](https://pgbouncer.org/changelog.html)

---

# pgbouncer.ini: connections

```ini
[databases]
appdb = host=127.0.0.1 port=5432 dbname=appdb

[pgbouncer]
listen_addr = 127.0.0.1
listen_port = 6432
auth_type = scram-sha-256
auth_file = /etc/pgbouncer/userlist.txt
admin_users = pgbouncer_admin
stats_users = pgbouncer_stats
```

`listen_addr` must change if clients or HAProxy run on other hosts.

---

# pgbouncer.ini: pooling

```ini
pool_mode = transaction
max_client_conn = 1000
default_pool_size = 30
min_pool_size = 5
reserve_pool_size = 10
reserve_pool_timeout = 3
server_idle_timeout = 600
client_idle_timeout = 0
max_prepared_statements = 200
log_connections = 1
log_disconnections = 1
log_pooler_errors = 1
```

An example, not a recommendation.

---

# Authentication

```text
"app_login" "SCRAM-SHA-256$4096:<salt, StoredKey, ServerKey>"
```

- Copy the verifier from `pg_authid.rolpassword`: it is a secret
- Restrict the file: `chmod 0600`, owned by the PgBouncer user
- With a SCRAM verifier, the client's login is reused for the server login
- `auth_query` is the alternative: use a restricted lookup role

---

# Connect

```bash
psql -h 127.0.0.1 -p 6432 -U app_login -d appdb
psql -h 127.0.0.1 -p 6432 -U pgbouncer_admin -d pgbouncer
```

```sql
SHOW POOLS;    SHOW CLIENTS;   SHOW SERVERS;
SHOW STATS;    SHOW DATABASES; SHOW USERS;
SHOW CONFIG;
RELOAD;
```

Some settings need a restart, not a reload.

---
layout: section
---

# 5. Pool modes

---

# Three modes

| Mode | Server connection held for | Use for |
|---|---|---|
| `session` (default) | The client session | Apps that need session state |
| `transaction` | One transaction | Stateless web and API work |
| `statement` | One statement | Rare, independent statements |

---

# Session mode

```ini
pool_mode = session
```

- Session behaviour is preserved
- `server_reset_query = DISCARD ALL` cleans up when the client leaves
- Idle clients keep server connections busy
- Little benefit with many persistent application connections

---

# Transaction mode: state leaks

```text
client A:  SET statement_timeout = '1234ms';
client B:  SHOW statement_timeout;          -> 1234ms

client A:  CREATE TEMP TABLE t (x int);
client B:  SELECT count(*) FROM t;          -> 0   (sees A's table)

client A:  SELECT pg_advisory_lock(42);     (then disconnects)
           the lock is still held
```

Tested with a pool of one. Session state does not just disappear: **other clients inherit it**.

---

# Avoid in transaction mode

<div class="grid grid-cols-2 gap-8">
<div>

- Session-level `SET`
- Temporary tables across transactions
- Session advisory locks
- `LISTEN`

</div>
<div>

- `WITH HOLD` cursors
- SQL `PREPARE` / `EXECUTE`
- `SET SESSION AUTHORIZATION`
- Relying on the backend PID

</div>
</div>

`server_reset_query` does not run in this mode by default.

---

# Use transaction-local settings

```sql
BEGIN;
SET LOCAL statement_timeout = '5s';
SELECT * FROM app.orders WHERE order_id = 100;
COMMIT;
```

For advisory locks, use `pg_advisory_xact_lock`.

---

# Prepared statements

- PgBouncer 1.21+ can track **protocol-level** named statements
- Controlled by `max_prepared_statements`
- The default became 200 in 1.24; on 1.22 it is `0`
- SQL `PREPARE` is not covered

On 1.22 with `0`, `pgbench -M prepared` reported:

```text
ERROR:  prepared statement "P_0" already exists
```

---

# Statement mode

```ini
pool_mode = statement
```

- Server connection released after each statement
- Multi-statement transactions are refused

```text
FATAL:  transaction blocks not allowed in statement pooling mode
```

---
layout: section
---

# 6. Pool configuration

---
zoom: 0.85
---

# Important settings

| Setting | Controls |
|---|---|
| `max_client_conn` | Client connections in total |
| `default_pool_size` | Server connections per pool |
| `min_pool_size` | Connections kept ready |
| `reserve_pool_size` / `_timeout` | Extra connections after a wait |
| `max_db_connections` | Server connections per database |
| `max_user_connections` | Server connections per user |
| `server_idle_timeout` | Close idle server connections |
| `server_lifetime` | Recycle server connections |

---

# Timeouts

| Setting | Limits |
|---|---|
| `query_wait_timeout` | Client waiting for a server |
| `client_idle_timeout` | Idle client |
| `idle_transaction_timeout` | Client idle in a transaction |
| `statement_timeout` (PostgreSQL) | One statement |
| `lock_timeout` (PostgreSQL) | Waiting for a lock |

When `query_wait_timeout` fires, the client is disconnected with `FATAL: query_wait_timeout`.

---

# Count every pool

A pool exists for each **database and user** pair.

```text
server connections  =  PgBouncer instances
                     x pools per instance
                     x (default_pool_size + reserve_pool_size)
                   + direct, admin and monitoring connections
```

The total must fit under `max_connections`. Replication uses `max_wal_senders`.

---

# Example limits

```ini
[databases]
appdb = host=10.20.30.10 port=5432 dbname=appdb max_db_connections=80

[pgbouncer]
pool_mode = transaction
max_client_conn = 1500
default_pool_size = 25
reserve_pool_size = 5
reserve_pool_timeout = 3
query_wait_timeout = 30
```

Check the file descriptor limit (`LimitNOFILE`) before raising client counts.

---

# Sizing method

1. Measure application concurrency
2. Measure transaction duration, average and tail
3. Measure CPU and I/O
4. Start with a small server pool
5. Load test with real SQL
6. Watch `cl_waiting` and `sv_active`
7. Change in small steps
8. Test failover and reconnects

---
layout: section
---

# 7. HAProxy

---

# Architecture

```mermaid {scale: 0.75}
graph TD
  A[Applications] --> H[HAProxy]
  H --> P1[PgBouncer 1]
  H --> P2[PgBouncer 2]
  P1 --> D[(Primary)]
  P2 --> D
```

HAProxy does not read SQL. Each pooler has its own pools.

---
zoom: 0.9
---

# TCP configuration

```ini
defaults
    mode tcp
    timeout connect 5s
    timeout client  1h
    timeout server  1h

frontend postgres_pool_frontend
    bind 10.20.30.20:6432
    default_backend pgbouncer_nodes

backend pgbouncer_nodes
    balance leastconn
    option tcp-check
    server pooler1 10.20.30.31:6432 check
    server pooler2 10.20.30.32:6432 check
```

Set timeouts longer than your longest idle pooled connection.

---

# Cancel requests need peering

A cancel arrives on a **new** connection, which HAProxy may send to the other pooler. In the lab, Ctrl-C then did nothing.

```ini
[pgbouncer]
; use 2 on the second pooler
peer_id = 1

[peers]
1 = host=10.20.30.31 port=6432
2 = host=10.20.30.32 port=6432
```

With peers, the same test was cancelled every time.

---

# A TCP check is not a role check

A successful check does not prove:

- The server is writable or is the current primary
- The database is healthy
- The pooler can authenticate
- A transaction can complete

---
zoom: 0.8
---

# Role-aware check with Patroni

```ini
listen pg_primary
    bind *:5000
    option httpchk GET /primary
    http-check expect status 200
    default-server check port 8008 on-marked-down shutdown-sessions
    server pg1 10.20.30.10:5432
    server pg2 10.20.30.11:5432

listen pg_replica
    bind *:5001
    balance leastconn
    option httpchk GET /replica
    http-check expect status 200
    default-server check port 8008 on-marked-down shutdown-sessions
    server pg1 10.20.30.10:5432
    server pg2 10.20.30.11:5432
```

Needs Patroni. Point each pooler's database entry at ports 5000 and 5001.

---

# Separate endpoints

| Name | Traffic |
|---|---|
| `db-write.internal` | Writes and strict reads |
| `db-read.internal` | Reads that tolerate lag |
| `db-admin.internal` | Administration |

---
layout: section
---

# 8. Read/write routing

---

# Route deliberately

```mermaid {scale: 0.9}
graph LR
  A[Application] -->|writes, strict reads| P[(Primary)]
  A -->|stale-tolerant reads| S[(Standby)]
  P -->|WAL| S
```

PgBouncer does not split reads and writes.

```text
ERROR:  cannot execute INSERT in a read-only transaction
```

---

# SELECT is not always safe

- Functions with side effects
- `SELECT ... FOR UPDATE`
- Temporary objects and session state
- Explicit transaction blocks
- Reads of something just written

---

# Client-side routing with libpq

```bash
psql "host=pg1,pg2 dbname=appdb user=app_login target_session_attrs=read-write"
psql "host=pg1,pg2 dbname=appdb user=app_login target_session_attrs=prefer-standby"
```

| Value | Connects to |
|---|---|
| `read-write` | A server accepting writes |
| `primary` / `standby` | That role (14+) |
| `prefer-standby` | A standby, else any (14+) |

Checked only when connecting. Driver support varies.

---

# Application pattern

- Separate write and read data sources
- Writes and strict reads go to the primary
- The application decides when stale data is acceptable
- Make retries safe and bounded

---
layout: section
---

# 9. Read replicas

---

# Confirm the role

```sql
SELECT pg_is_in_recovery();   -- false: primary, true: standby
SHOW hot_standby;
```

Also check readiness and that the topology is the expected one.

---

# Lag on the primary

```sql
SELECT application_name, client_addr, state, sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS bytes_behind,
       replay_lag
FROM pg_stat_replication;
```

Measure from the current WAL position. From `sent_lsn`, WAL not yet sent is missed.

---

# Lag on the standby

```sql
SELECT * FROM pg_stat_wal_receiver;

SELECT now() - pg_last_xact_replay_timestamp() AS since_last_replay;
```

The time value also grows when the primary is idle.

---

# Causes of lag

<div class="grid grid-cols-2 gap-8">
<div>

- Network latency
- Standby storage
- WAL volume
- CPU saturation

</div>
<div>

- Long standby queries
- Recovery conflicts
- Replication settings

</div>
</div>

---

# Read-after-write

- Replicas are not immediately consistent
- Simplest: read from the primary after writing
- PostgreSQL 19 adds `WAIT FOR LSN`

```sql
-- primary, after COMMIT
SELECT pg_current_wal_insert_lsn();
-- standby, outside a transaction block
WAIT FOR LSN '0/306EE20' WITH (TIMEOUT '2s');
```

[PostgreSQL 19 reference](https://www.postgresql.org/docs/19/sql-wait-for.html) · not run in this lab

---

# Replica checklist

- Separate read endpoint
- Standby role and health verified
- Lag monitored
- Stale reads acceptable for that workload
- Strict reads use a consistent path
- Failover tested; retries safe

---
layout: section
---

# 10. Monitoring

---

# SHOW POOLS

| Column | Meaning |
|---|---|
| `cl_active` | Clients linked to a server, or idle with nothing queued |
| `cl_waiting` | Clients waiting for a server |
| `sv_active` | Server connections linked to a client |
| `sv_idle` | Free server connections |
| `maxwait` | Longest current wait, seconds |
| `pool_mode` | Effective mode |

In the lab, two idle clients showed `cl_active = 2`, `sv_active = 0`.

---

# Other views

| Command | Review |
|---|---|
| `SHOW CLIENTS` | User, database, address, state, wait |
| `SHOW SERVERS` | State, age, last activity |
| `SHOW STATS` | Transactions, queries, bytes, average times |

---

# Correlate

- Application pool metrics
- PgBouncer waits and saturation
- PostgreSQL activity and query performance
- CPU and I/O
- Replication role and lag

Few PostgreSQL connections can hide hundreds of waiting clients.

---

# Long transactions

```sql
SELECT pid, usename, application_name,
       now() - xact_start AS transaction_age,
       state, left(query, 250) AS query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start;
```

---
layout: section
---

# 11. Tuning and high availability

---

# Pool too small or too large

<div class="grid grid-cols-2 gap-8">
<div>

## Too small

- `cl_waiting` stays high
- `maxwait` grows
- PostgreSQL has spare capacity
- Server pool always busy

</div>
<div>

## Too large

- Many backends
- More context switches
- Memory pressure
- Throughput stops rising

</div>
</div>

---

# Fix queries first

- Use `pg_stat_statements`, `EXPLAIN`, wait events and OS metrics
- No external calls or user input inside transactions
- Batch large jobs and commit promptly
- More connections make a saturated database worse

---

# Benchmark

```bash
pgbench -i -s 50 appdb                                   # direct, once
pgbench -h db  -p 5432 -U app_login -c 50 -T 60 -M extended appdb
pgbench -h pool -p 6432 -U app_login -c 50 -T 60 -M extended appdb
```

- Add `-C` to measure connection churn
- Compare throughput, tail latency, backends, CPU and memory
- Use your own SQL before sizing production

---

# Pooler high availability

- Two or more poolers behind a stable endpoint
- The endpoint itself must not be a single point of failure
- Configure peering for cancel requests
- Test pooler restarts and client reconnects
- Test primary failover: the old primary must not take writes

---
layout: section
---

# 12. Labs

---
zoom: 0.9
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Direct connections | 8 | Monitor PgBouncer |
| 2 | Connection limits | 9 | HAProxy with PgBouncer |
| 3 | Install PgBouncer | 10 | Read and write endpoints |
| 4 | Session pooling | 11 | Replica lag |
| 5 | Transaction pooling | 12 | Primary failover |
| 6 | Statement pooling | 13 | Pool saturation |
| 7 | Tune pool sizes | 14 | Pooled vs direct benchmark |

---

# Checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Limits and reserved slots reviewed
- Pool mode matches the application
- Total server connections budgeted
- Authentication files protected
- PgBouncer patched

</div>
<div>

- Waits and timeouts monitored
- Role-aware health checks
- Peering if multiple poolers
- Read-after-write rule documented
- Failover tested

</div>
</div>

---
layout: center
class: text-center
---

# Next: Module 15

## Backup and Recovery Operations

[PostgreSQL documentation](https://www.postgresql.org/docs/)
