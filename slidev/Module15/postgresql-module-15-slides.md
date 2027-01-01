---
theme: default
title: PostgreSQL Maintenance and Upgrades
info: Module 15 - health checks, updates, upgrades, migration and rollback
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Maintenance and Upgrades

Module 15 · health checks, updates, upgrades, migration and rollback

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Maintain databases safely, and plan, run, validate and recover from upgrades and migrations.

Rehearse everything on a disposable cluster. Never run upgrades, cleanup or rollback exercises on production without an approved change.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Routine maintenance
2. Health checks
3. Minor updates
4. Major upgrades
5. pg_upgrade
6. Logical migration
7. Migration planning

</div>
<div>

8. Extensions
9. Database cleanup
10. Indexes and statistics
11. Configuration management
12. Maintenance windows
13. Rollback planning
14. Labs

</div>
</div>

---
layout: section
---

# 1. Routine maintenance

---

# Categories

| Category | Typical activity |
|---|---|
| Routine | Logs, connections, capacity |
| Automatic | Autovacuum, auto-analyze |
| Preventive | Capacity review, restore tests |
| Corrective | Remove objects, rebuild an index |
| Release | Minor version update |
| Lifecycle | Major upgrade |

---

# Daily checks

<div class="grid grid-cols-2 gap-8">
<div>

- Service and cluster up
- Application connectivity
- Sessions and long transactions
- Lock waits, deadlocks
- Replication state and lag
- WAL and retained WAL

</div>
<div>

- Disk space
- Backup completion
- Server and OS logs
- Autovacuum and stale statistics
- Alerts and monitoring gaps

</div>
</div>

---

# Is the cluster really up?

```bash
pg_lsclusters                                   # Debian/Ubuntu
sudo systemctl status postgresql@16-main
pg_isready -h 127.0.0.1 -p 5432
sudo tail -n 100 /var/log/postgresql/postgresql-16-main.log
```

On Debian and Ubuntu, `postgresql.service` is a meta unit that runs `/bin/true`. It can report **active** while a cluster is down.

---

# Weekly and monthly

<div class="grid grid-cols-2 gap-8">
<div>

## Weekly

- Growth and top SQL
- Dead tuples
- Unused or duplicate indexes
- Replication slot retention
- Inodes, expiring certificates

</div>
<div>

## Monthly

- Restore test
- Release and security status
- Configuration drift
- Capacity forecast
- Privileged access, runbooks

</div>
</div>

---
zoom: 0.9
---

# Maintenance register

| Field | Example |
|---|---|
| Cluster | production-pg01 |
| Version | 16.16 |
| Owner | Database Operations |
| RPO / RTO | Agreed by the service owner |
| Maintenance window | Approved window |
| Extensions | Inventory |
| Last restore test | Date |

---
layout: section
---

# 2. Health checks

---

# Identity and size

```sql
SELECT version();
SHOW server_version_num;

SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database
WHERE datallowconn
ORDER BY pg_database_size(datname) DESC;
```

---

# Largest tables

```sql
SELECT schemaname, relname,
       pg_size_pretty(pg_total_relation_size(relid)) AS total_size,
       pg_size_pretty(pg_relation_size(relid))       AS table_size,
       pg_size_pretty(pg_indexes_size(relid))        AS index_size
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC
LIMIT 20;
```

---

# Long-running statements

```sql
SELECT pid, usename, datname, application_name,
       now() - query_start AS query_duration,
       wait_event_type, wait_event, left(query, 300) AS query_text
FROM pg_stat_activity
WHERE state = 'active'
  AND backend_type = 'client backend'
  AND query_start < now() - interval '5 minutes'
ORDER BY query_start;
```

Without the `backend_type` filter, replication senders show up as long-running queries.

---

# Idle in transaction

```sql
SELECT pid, usename, datname,
       now() - xact_start AS transaction_age,
       left(query, 200) AS last_query
FROM pg_stat_activity
WHERE state = 'idle in transaction'
ORDER BY xact_start;
```

Set thresholds from application behaviour, not a universal number.

---

# Blocking

```sql
SELECT blocked.pid AS blocked_pid, blocking.pid AS blocking_pid,
       now() - blocked.query_start AS blocked_duration,
       left(blocked.query, 200)  AS blocked_query,
       left(blocking.query, 200) AS blocking_query
FROM pg_stat_activity AS blocked
JOIN pg_stat_activity AS blocking
  ON blocking.pid = ANY (pg_blocking_pids(blocked.pid))
ORDER BY blocked.query_start;
```

Understand the transaction and its impact before terminating anything.

---

# Replication

```sql
-- primary
SELECT application_name, state, sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS bytes_behind,
       write_lag, flush_lag, replay_lag
FROM pg_stat_replication;

-- standby
SELECT pg_is_in_recovery(), pg_last_wal_receive_lsn(),
       pg_last_wal_replay_lsn(), pg_last_xact_replay_timestamp();
```

An old replay timestamp can simply mean an idle primary.

---

# Checkpoints

```sql
SELECT * FROM pg_stat_checkpointer;   -- 17 and later
```

```sql
SELECT * FROM pg_stat_bgwriter;       -- 16 and earlier
```

---

# Operating system

```bash
df -h ; df -i ; free -h
vmstat 1 5
iostat -xz 1 5
findmnt ; lsblk -f
```

---

# Report a status

| Status | Meaning |
|---|---|
| Healthy | Within agreed thresholds |
| Warning | Degraded, still operating |
| Critical | Objective or safety margin breached |
| Unknown | Data missing or stale |

Never count missing data as healthy.

---
layout: section
---

# 3. Minor updates

---
zoom: 0.9
---

# Supported versions

| Major | Latest minor | Final release |
|---|---|---|
| 19 | 19.0 | November 2031 |
| 18 | 18.7 | November 2030 |
| 17 | 17.12 | November 2029 |
| 16 | 16.16 | November 2028 |
| 15 | 15.20 | November 2027 |
| 14 | 14.25 | **Ended** November 2026 |

As of early January 2027. [Versioning policy](https://www.postgresql.org/support/versioning)

---

# Release schedule

From February 2027, minor releases come every two months: the second Thursday of each even month.

First date: **11 February 2027**. Out-of-cycle releases are still possible.

[Announcement](https://www.postgresql.org/about/news/3482/)

---

# What a minor update is

- Same major version, same data directory
- Bug and security fixes
- Every server process must restart
- Releases are cumulative
- Read the notes for **each** release you skip: some need extra steps

---

# Capture before updating

```bash
psql -X -d postgres -c "SHOW server_version;"
psql -X -d postgres -c "SHOW data_directory;"
dpkg -l | grep postgresql          # Debian/Ubuntu
rpm -qa | grep -i postgresql       # RHEL family
```

Also verify backups, extensions, HA steps and disk space.

---

# Update and validate

1. Confirm the target package
2. Enter maintenance state, coordinate HA
3. Apply the package update
4. Restart the correct cluster
5. Check version and logs
6. Test the application, extensions and replication
7. Check backups and monitoring
8. Record the change

---

# Rollback is not just downgrade

A package downgrade is not automatically safe.

Follow the vendor guidance. Recovery may mean restoring a verified backup or rebuilding from a good standby.

---
layout: section
---

# 4. Major upgrades

---

# What can change

<div class="grid grid-cols-2 gap-8">
<div>

- Data file format
- SQL and planner behaviour
- System catalogs
- Parameters and defaults

</div>
<div>

- Extension binaries
- Replication and clients
- Collation libraries
- Authentication

</div>
</div>

---

# Methods

| Method | Downtime | Typical use |
|---|---|---|
| `pg_upgrade` | Short, planned | Large clusters |
| Dump and restore | Longer | Clean or selective migration |
| Logical replication | Small cutover | Controlled switch |
| Provider tooling | Varies | Managed services |

---

# Discovery

<div class="grid grid-cols-2 gap-8">
<div>

- Source and target versions
- OS and architecture
- Extensions
- Database sizes, tablespaces
- Collation versions
- Data checksums

</div>
<div>

- Replication topology
- Backups and restore evidence
- Drivers and ORMs
- Jobs and integrations
- Authentication, TLS
- Custom monitoring

</div>
</div>

---

# Rehearse

- Use a recent, representative copy
- Read the release notes of **every** intervening major
- Time the backup, upgrade, statistics, validation and standby rebuild
- Time the rollback too

---
layout: section
---

# 5. pg_upgrade

---

# Transfer modes

| Mode | Data files | Old cluster afterwards |
|---|---|---|
| copy (default) | Copied | Untouched |
| `--clone` | Cloned, where supported | Untouched |
| `--link` | Hard links | Unsafe once new starts |
| `--swap` (18+) | Directories moved | Destroyed once transfer begins |

[pg_upgrade documentation](https://www.postgresql.org/docs/current/pgupgrade.html)

---

# Record the old cluster

```sql
SHOW data_directory;  SHOW config_file;  SHOW hba_file;
SHOW port;            SHOW shared_preload_libraries;
SHOW data_checksums;

SELECT e.extname, e.extversion, n.nspname
FROM pg_extension e
JOIN pg_namespace n ON n.oid = e.extnamespace
ORDER BY 1;
```

---

# Initialize the new cluster

```bash
/path/to/new/bin/initdb -D /path/to/new/data \
  --encoding=UTF8 --locale=en_US.UTF-8
```

Match encoding and locale. **Match data checksums**: 18 and later enable them by default. For an old cluster without them, add `--no-data-checksums`.

```text
old cluster does not use data checksums but the new one does
```

---

# Check, then upgrade

```bash
/path/to/new/bin/pg_upgrade \
  --old-bindir=/path/to/old/bin  --new-bindir=/path/to/new/bin \
  --old-datadir=/path/to/old/data --new-datadir=/path/to/new/data \
  --check
```

- Run as the PostgreSQL OS user, from a writable directory
- Run again without `--check` to upgrade: both servers stopped
- `--jobs` speeds up large clusters
- Debian/Ubuntu also offer `pg_upgradecluster`

---

# What --check does not prove

In the lab, `--check` reported **Clusters are compatible** although the new cluster was missing `shared_preload_libraries`.

- Copy configuration settings across yourself
- Start the new cluster and test each extension
- Test the application

---

# Refresh statistics

```bash
vacuumdb --all --analyze-in-stages --missing-stats-only   # 18+ tools
vacuumdb --all --analyze-only
```

- 18+ `pg_upgrade` carries over most planner statistics
- Older targets carry none: `vacuumdb --all --analyze-in-stages`
- The old `analyze_new_cluster` script is no longer generated

---

# After the upgrade

1. Read the output and any generated scripts
2. Restore configuration
3. Run `update_extensions.sql` if created
4. Start the new cluster, refresh statistics
5. Reindex where collation review requires
6. Rebuild standbys, check backups and monitoring
7. Keep the old cluster as the rollback policy says

---

# Validate

```sql
SELECT version();
SELECT extname, extversion FROM pg_extension ORDER BY 1;

SELECT indexrelid::regclass, indisvalid, indisready
FROM pg_index WHERE NOT indisvalid OR NOT indisready;

SELECT conrelid::regclass, conname, contype
FROM pg_constraint WHERE NOT convalidated;
```

Compare with a baseline taken before the upgrade.

---
layout: section
---

# 6. Logical migration

---

# Dump and restore: globals first

```bash
pg_dumpall -h source-db --globals-only -f globals.sql
pg_dump    -h source-db -Fc -d application_db -f application_db.dump

psql     -h target-db -d postgres -f globals.sql     # review it first
createdb -h target-db application_db
pg_restore -h target-db -j 4 -d application_db application_db.dump
```

Without the roles, the restore reports `role "app" does not exist`.

---

# Migration sequence

1. Build and secure the target
2. Install extensions
3. Create roles and tablespaces
4. Export and restore
5. Check ownership and grants
6. Recreate jobs and integrations
7. Validate counts and behaviour
8. Freeze writes, cut over, monitor

---

# Logical replication

```bash
pg_dump -h source-db -s application_db | psql -h target-db application_db
```

```sql
-- source (wal_level = logical)
CREATE PUBLICATION migration_pub FOR TABLE public.customers, public.orders;

-- target
CREATE SUBSCRIPTION migration_sub
  CONNECTION 'host=source-db.example dbname=application_db
              user=replicator sslmode=verify-full'
  PUBLICATION migration_pub;
```

Supply the password through a protected `.pgpass`, not in SQL.

---

# Sequences are not copied

```text
rows = 1000    sequence on source = 1000    on target = 1

INSERT on the target after cutover:
ERROR:  duplicate key value violates unique constraint "orders_pkey"
```

After the write freeze, generate the commands on the source and run them on the target:

```sql
SELECT format('SELECT setval(%L, %s);',
              format('%I.%I', schemaname, sequencename), last_value)
FROM pg_sequences
WHERE last_value IS NOT NULL;
```

---

# PostgreSQL 19 sequences

With a version 19 publisher, sequences can be synchronized.

```sql
CREATE PUBLICATION seq_pub FOR ALL SEQUENCES;   -- source
ALTER SUBSCRIPTION migration_sub REFRESH SEQUENCES;   -- target, at cutover
```

The subscription must include that publication. Values are not streamed continuously.

[Documentation](https://www.postgresql.org/docs/current/logical-replication-sequences.html) · not run in this lab

---

# DDL is not replicated

```text
ERROR:  logical replication target relation "public.orders"
        is missing replicated column: "note"
```

Apply schema changes on both sides, usually target first for new columns. Better: freeze DDL during the migration.

---

# Other limits

- Large objects need separate migration
- `UPDATE` and `DELETE` need a replica identity
- Apply conflicts stop replication
- An inactive slot keeps WAL on the source
- Fence the source at cutover

---
layout: section
---

# 7. Migration planning

---

# Scope and objectives

<div class="grid grid-cols-2 gap-8">
<div>

## Scope

- Databases, schemas, volume
- Extensions, roles, tablespaces
- Replication, endpoints, jobs
- Backup dependencies

</div>
<div>

## Agree with owners

- Maximum downtime
- RPO and RTO
- Data validation
- Performance and security criteria

</div>
</div>

---

# Decision matrix

| Requirement | Evaluate |
|---|---|
| Large cluster, short planned downtime | `pg_upgrade` |
| Clean target, longer downtime | Dump and restore |
| Low downtime, supported schema | Logical replication |
| Selected objects only | Dump and restore, or ETL |
| Managed database | Provider tooling |

---

# Dependency map

<div class="grid grid-cols-2 gap-8">
<div>

- Applications and poolers
- DNS and service discovery
- Firewalls
- TLS certificates
- Monitoring

</div>
<div>

- Backup agents
- Replication and HA
- ETL and reporting
- Scheduled jobs and scripts

</div>
</div>

---

# Runbook

Change ID and owners · scope · source and target · pre-checks · backup and restore evidence · exact commands · timings · validation and expected results · go/no-go points · rollback triggers and steps · communication · monitoring period

---

# Do not proceed if

- There is no verified backup
- Version or extension compatibility is unresolved
- A critical pre-check fails or disk is short
- Replication or HA state is unclear
- Application owners are unavailable
- Rollback is untested or does not fit the window

---
layout: section
---

# 8. Extensions

---

# Inventory every database

```sql
SELECT e.extname, e.extversion, n.nspname
FROM pg_extension e
JOIN pg_namespace n ON n.oid = e.extnamespace
ORDER BY 1;

SELECT name, default_version, installed_version
FROM pg_available_extensions
ORDER BY name;
```

Availability on this server says nothing about the target version.

---

# Compatibility

<div class="grid grid-cols-2 gap-8">
<div>

- Target major supported
- Package and OS libraries
- `shared_preload_libraries`
- SQL upgrade path

</div>
<div>

- Data migration needs
- Release notes
- Application dependencies
- Never copy old `.so` files

</div>
</div>

---

# Preload libraries

```sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
SELECT count(*) FROM pg_stat_statements;
```

```text
ERROR:  pg_stat_statements must be loaded via shared_preload_libraries
```

`CREATE EXTENSION` succeeds without it. Changing the setting needs a restart.

---

# Create, update, remove

```sql
CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA extensions;
ALTER EXTENSION pg_trgm UPDATE;
SELECT * FROM pg_extension_update_paths('pg_trgm') WHERE path IS NOT NULL;
DROP EXTENSION pg_trgm RESTRICT;
```

`CASCADE` removes dependent objects. Avoid it unless that is the intent.

---

# Extension register

| Extension | Preload | Owner |
|---|---|---|
| pg_stat_statements | Yes | DBA |
| pgcrypto | No | DBA |
| PostGIS | Depends on feature | GIS team |
| pgvector | No | Application team |

Record installed versions and verified target support.

---
layout: section
---

# 9. Database cleanup

---

# Before deleting

1. Name the owner
2. Confirm it is unused
3. Check dependencies and retention
4. Back up if required
5. Test outside production
6. Approve and record

---

# Find candidates

```sql
SELECT count(*) FROM public.audit_events
WHERE created_at < now() - interval '2 years';
```

Age alone is not a reason to delete. Use the approved retention rule.

---

# Delete in batches

```sql
WITH batch AS (
    SELECT id FROM public.event_queue
    WHERE processed_at < now() - interval '90 days'
    ORDER BY id
    LIMIT 5000
)
DELETE FROM public.event_queue AS e
USING batch
WHERE e.id = batch.id;
```

One transaction per batch. Watch WAL, replication lag and dead tuples.

---

# Roles and objects

```sql
SELECT rolname, rolsuper, rolcreatedb, rolcreaterole, rolcanlogin
FROM pg_roles ORDER BY rolname;
```

`REASSIGN OWNED` and `DROP OWNED` work on one database at a time (plus shared objects). Run them in each before `DROP ROLE`.

---

# Space

```sql
VACUUM (VERBOSE, ANALYZE) public.orders;
```

- `VACUUM` makes space reusable; usually does not shrink files
- `VACUUM FULL` needs an exclusive lock and extra disk
- Never delete files in `PGDATA` or `pg_wal` by hand

---
layout: section
---

# 10. Indexes and statistics

---

# Index usage

```sql
SELECT schemaname, relname, indexrelname, idx_scan,
       pg_size_pretty(pg_relation_size(indexrelid)) AS index_size
FROM pg_stat_user_indexes
ORDER BY idx_scan, pg_relation_size(indexrelid) DESC;
```

Check reset time, constraints, rare jobs and **standbys**, which keep their own counts.

---

# Reindex

```sql
REINDEX INDEX CONCURRENTLY public.orders_customer_id_idx;
```

- Not inside a transaction block
- Takes longer and needs more disk
- A failed run can leave an invalid `_ccnew` index to drop
- Plain `REINDEX` blocks writes

---

# Bloat and duplicates

- No single bloat percentage is reliable
- Use size, churn and scan behaviour together
- Similar indexes may differ: uniqueness, predicate, expression, `INCLUDE`, operator class, sort order

---

# Analyze

```sql
ANALYZE public.orders;

SELECT relname, n_live_tup, n_dead_tup,
       last_autovacuum, last_analyze, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC;
```

---

# Better estimates

```sql
ALTER TABLE public.orders ALTER COLUMN status SET STATISTICS 500;

CREATE STATISTICS orders_customer_status_stats (dependencies, mcv)
ON customer_id, status FROM public.orders;

ANALYZE public.orders;
```

---

# Autovacuum settings

```sql
SELECT name, setting FROM pg_settings
WHERE name LIKE 'autovacuum%' ORDER BY name;
```

Tune large or busy tables individually. Do not disable autovacuum.

---
layout: section
---

# 11. Configuration management

---

# Where settings come from

- `postgresql.conf` and included files
- `postgresql.auto.conf` (`ALTER SYSTEM`)
- Command line and service manager
- Built-in defaults

```sql
SHOW config_file; SHOW hba_file; SHOW ident_file; SHOW data_directory;
```

---

# Effective values

```sql
SELECT name, setting, unit, context, source,
       sourcefile, sourceline, pending_restart
FROM pg_settings
WHERE name IN ('shared_buffers', 'work_mem', 'max_connections');

SELECT name, setting FROM pg_settings WHERE pending_restart;
```

---

# Validate files

```sql
SELECT sourcefile, sourceline, name, setting, error
FROM pg_file_settings
WHERE error IS NOT NULL;
```

It finds errors in the files, not unsafe values.

---

# Change process

1. Record the current value
2. Find its source and context
3. Read the documentation, estimate impact
4. Change one group at a time
5. Check `pg_file_settings`
6. Reload or schedule a restart
7. Confirm, monitor, record the rollback value

Keep templates in version control, without secrets.

---
layout: section
---

# 12. Maintenance windows

---

# Define the window

<div class="grid grid-cols-2 gap-8">
<div>

- Start and end time
- Owner approval
- Operator and backup operator
- Application contacts

</div>
<div>

- Monitoring coverage
- User communication
- Write freeze
- Rollback deadline

</div>
</div>

---

# During maintenance

1. Announce start, confirm health
2. Drain writes
3. Run the approved runbook, record timings
4. Validate
5. Explicit go/no-go
6. Resume traffic only after checks pass
7. Announce completion or rollback

---

# Afterwards

- Watch errors, latency, resources, WAL, lag, locks, autovacuum, backups and jobs
- Compare with the baseline
- Record times, versions, deviations, incidents and acceptance

---
layout: section
---

# 13. Rollback planning

---

# What recovery may take

- Keep the old cluster unchanged
- Restore the pre-upgrade backup
- Rebuild from a good standby
- Switch traffic back **before** any writes
- A tested reverse migration

Old binaries cannot open a newer data directory.

---

# Triggers

Critical transactions fail · data validation fails · serious performance regression · HA cannot be restored · a required extension fails · recovery objectives at risk · the decision deadline passes

Make them measurable and agreed in advance.

---

# The write-direction rule

Once applications write to the new cluster, the old one is no longer a safe fallback.

Prove there are no unique writes, or reconcile them with a tested procedure.

**Never** run both as writable primaries.

---

# pg_upgrade rollback

| State | Old cluster |
|---|---|
| copy or clone | Can be restarted |
| link, new never started | Rename `pg_control.old`, then start |
| link, new started | Restore from backup |
| swap, after transfer begins | Restore from backup |

In the lab, the old cluster refused to start after `--link`: `pg_control` had been renamed.

---

# Logical migration rollback

- Before cutover: only the source takes writes
- After: fence the source
- To go back: stop writes, check for target-only data, reconcile
- Verify sequences and non-replicated objects
- Reopen exactly one writable system

---

# Backup evidence

A backup is unproven until restored.

Record: identifier and time · method and tool version · WAL coverage · restore result · recovery duration · integrity check · owner and location

---
layout: section
---

# 14. Labs

---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Daily health report | 7 | pg_upgrade test |
| 2 | Autovacuum review | 8 | Dump and restore |
| 3 | Index candidates | 9 | Replication cutover |
| 4 | Extension inventory | 10 | Configuration audit |
| 5 | Minor update rehearsal | 11 | Cleanup rehearsal |
| 6 | Upgrade discovery | 12 | Tabletop exercise |

---

# Upgrade checklist

<div class="grid grid-cols-2 gap-8">
<div>

- All release notes read
- Method rehearsed
- Extensions and application verified
- Checksums and locale matched
- Restore tested

</div>
<div>

- Disk capacity checked
- RPO, RTO, downtime agreed
- Rollback rehearsed
- Statistics plan
- Owners informed

</div>
</div>

---
zoom: 0.9
---

# Common mistakes

| Mistake | Instead |
|---|---|
| Upgrade treated like an update | Use a migration method |
| Untested backup | Restore it first |
| `VACUUM FULL` as routine | Plain vacuum |
| Dropping on low `idx_scan` | Review dependencies |
| Deleting from `pg_wal` | Fix the retention cause |
| No rollback deadline | Agree it in advance |

---
layout: center
class: text-center
---

# End of Module 15

[PostgreSQL documentation](https://www.postgresql.org/docs/)
