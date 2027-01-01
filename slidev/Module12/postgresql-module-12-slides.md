---
theme: default
title: PostgreSQL Monitoring and Troubleshooting
info: Module 12 - logs, statistics views, locks, alerting and incidents
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Monitoring and Troubleshooting

Module 12 · logs, statistics views, locks, alerting and incidents

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Monitor PostgreSQL, recognise abnormal behaviour and work through incidents methodically.

Monitoring means knowing what a metric means, its baseline, and the safe action it calls for.

Lab: a dedicated cluster. No destructive diagnostics on production.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Logging
2. Rotation
3. Connections and activity
4. Statistics views
5. Replication, WAL, checkpoints
6. pg_stat_statements

</div>
<div>

7. Locks and deadlocks
8. Long queries and idle transactions
9. Health checks
10. Disk and memory
11. Alerting
12. Incidents and labs

</div>
</div>

---
layout: section
---

# 1. Logging

---

# Why logs matter

<div class="grid grid-cols-2 gap-8">
<div>

- Startup and shutdown
- Authentication and connections
- SQL errors
- Slow queries
- Deadlocks and lock waits

</div>
<div>

- Checkpoints and autovacuum
- Replication and recovery
- Reloads and restarts
- Storage problems

</div>
</div>

Metrics show trends; logs often explain **why**.

---

# Destinations

| Destination | Note |
|---|---|
| `stderr` | Captured by `logging_collector` |
| `csvlog` | Needs the collector |
| `jsonlog` | PostgreSQL 15+, needs the collector |
| `syslog` | System logging |
| `eventlog` | Windows |

---

# Find the logs

```sql
SHOW data_directory;
SHOW log_directory;       -- relative paths are under the data directory
SHOW log_filename;
SHOW logging_collector;
SELECT pg_current_logfile();   -- NULL without the collector
```

```bash
sudo journalctl -u 'postgresql*' --since "1 hour ago"
```

On Debian and Ubuntu the cluster unit is `postgresql@<version>-main`, and logs are usually in `/var/log/postgresql/`.

---

# Read and search

```bash
tail -n 100 /path/to/postgresql.log
tail -f /path/to/postgresql.log
grep -iE 'ERROR|FATAL|PANIC|deadlock|timeout' /path/to/postgresql.log
```

---

# Severity

| Level | Meaning |
|---|---|
| `WARNING` | Something likely to be a problem |
| `ERROR` | The statement failed |
| `LOG` | Operational information |
| `FATAL` | The session ends |
| `PANIC` | All sessions end; server recovery follows |

Also `DEBUG`, `INFO`, `NOTICE`.

---

# Review habits

- Known time zone, PID and session in every line
- Correlate with application and OS events
- Logs may hold sensitive data: restrict access
- Keep enough history
- Privacy review before logging SQL or parameters

---
zoom: 0.9
---

# Logging configuration

```ini
logging_collector = on                 # restart required
log_destination = 'stderr'
log_directory = 'log'
log_filename = 'postgresql-%Y-%m-%d_%H%M%S.log'
log_min_messages = warning
log_min_error_statement = error
log_line_prefix = '%m [%p] %q%u@%d app=%a client=%h '
log_connections = on
log_disconnections = on
log_lock_waits = on
deadlock_timeout = '1s'
log_checkpoints = on
log_autovacuum_min_duration = '1s'
```

Illustrative, not universal defaults.

---
zoom: 0.9
---

# Line prefix

| Escape | Meaning |
|---|---|
| `%m` | Time with milliseconds |
| `%p` | Process ID |
| `%q` | Non-session processes stop here |
| `%u` `%d` `%a` | User, database, application |
| `%h` / `%r` | Host / host and port |
| `%e` | SQLSTATE |
| `%c` | Session ID |

Set `application_name` in every connection string.

---

# Slow and chosen statements

```ini
log_min_duration_statement = '1000ms'
log_statement = 'ddl'          # none | ddl | mod | all
```

- A low threshold on a busy server produces huge logs
- `all` can expose sensitive values
- `log_lock_waits` logs waits longer than `deadlock_timeout`
- `deadlock_timeout` is **not** a query timeout

---

# Apply and verify

```sql
SELECT name, setting, context, source, pending_restart
FROM pg_settings
WHERE name IN ('logging_collector','log_destination',
               'log_min_duration_statement','log_line_prefix');

SELECT pg_reload_conf();

SELECT sourcefile, sourceline, name, error
FROM pg_file_settings WHERE error IS NOT NULL;
```

Then generate a test event and find it in the log.

---
layout: section
---

# 2. Rotation

---

# Rotation settings

```ini
log_rotation_age = '1d'
log_rotation_size = '100MB'
log_filename = 'postgresql-%a.log'   # weekday name: 7 files
log_truncate_on_rotation = on
```

- Truncation happens only on **time-based** rotation, not size or restart
- With date-and-time file names nothing is ever overwritten, so old files pile up
- With weekday names, size rotation reopens the same day's file
- PostgreSQL does not delete or compress by age

---

# External rotation and retention

- With `logrotate`, make PostgreSQL reopen files; `copytruncate` can lose lines
- Keep recent logs locally, compress older
- Keep incident logs longer
- Ship to a central platform
- Restrict access; meet legal and privacy rules

---

# Log disk usage

```bash
df -h
du -sh /path/to/postgresql/log
find /path/to/postgresql/log -type f -printf '%s %p\n' | sort -nr | head
```

Confirm what a file is before removing it. Never delete data or WAL files to free log space.

---
layout: section
---

# 3. Connections and activity

---

# Count client sessions

```sql
SELECT count(*) AS client_sessions,
       current_setting('max_connections')::int AS max_connections,
       round(100.0 * count(*) /
             current_setting('max_connections')::int, 2) AS used_percent
FROM pg_stat_activity
WHERE backend_type = 'client backend';
```

- Without the filter, background processes inflate the count
- Reserved slots and role limits mean this is only an indicator

---

# Group the sessions

```sql
SELECT datname, usename, application_name, state, count(*)
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3, 4
ORDER BY count(*) DESC;
```

---

# Connection planning

- Pool connections and size pools deliberately
- Set connection timeouts
- Watch pool wait queues
- Keep slots reserved for administrators
- Each backend costs memory
- Do not raise `max_connections` first

---
zoom: 0.9
---

# pg_stat_activity

| Column | Purpose |
|---|---|
| `pid`, `datname`, `usename` | Who |
| `application_name`, `client_addr` | From where |
| `backend_start`, `xact_start` | Session and transaction start |
| `query_start`, `state_change` | Statement timing |
| `state`, `wait_event_type`, `wait_event` | What it is doing |
| `backend_xmin` | Snapshot horizon |
| `query` | Current or **last** statement |

---

# Active and idle

```sql
SELECT pid, usename, datname, state, wait_event_type, wait_event,
       query_start, left(query, 300) AS query
FROM pg_stat_activity
WHERE state = 'active' ORDER BY query_start;

SELECT pid, usename, now() - state_change AS idle_for
FROM pg_stat_activity
WHERE state = 'idle' ORDER BY state_change;
```

---

# States and waits

<div class="grid grid-cols-2 gap-8">
<div>

## State

- `active`
- `idle`
- `idle in transaction`
- `... (aborted)`
- `fastpath function call`
- `disabled`

</div>
<div>

## Wait type

- `Lock`, `LWLock`
- `IO`, `IPC`
- `Client`
- `BufferPin`
- `Activity`, `Timeout`

</div>
</div>

`active` with a wait event is not using CPU.

---

# Permissions

```sql
GRANT pg_monitor TO monitoring_user;
```

- Other users' query text needs `pg_read_all_stats` (part of `pg_monitor`)
- Use a dedicated monitoring role, not a superuser
- Protect what it can read

---
layout: section
---

# 4. Statistics views

---

# pg_stat_database

```sql
SELECT datname, numbackends, xact_commit, xact_rollback,
       blks_read, blks_hit, temp_files, temp_bytes,
       deadlocks, conflicts, stats_reset
FROM pg_stat_database ORDER BY datname;

SELECT datname, round(100.0 * blks_hit /
       nullif(blks_hit + blks_read, 0), 2) AS hit_percent
FROM pg_stat_database WHERE datname IS NOT NULL;
```

---

# Reading the counters

- Cumulative: take two samples and compute rates
- Check `stats_reset` before drawing conclusions
- The hit ratio ignores the OS cache
- High `temp_bytes` means spills: look at plans first

---

# Tables

```sql
SELECT relname, seq_scan, idx_scan, n_tup_ins, n_tup_upd,
       n_tup_del, n_live_tup, n_dead_tup,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC LIMIT 20;
```

A sequential scan is not automatically a problem.

---

# Indexes

```sql
SELECT s.relname, s.indexrelname, s.idx_scan,
       pg_size_pretty(pg_relation_size(s.indexrelid)) AS size,
       i.indisunique
FROM pg_stat_user_indexes s
JOIN pg_index i USING (indexrelid)
WHERE s.idx_scan = 0
ORDER BY pg_relation_size(s.indexrelid) DESC;
```

---

# Before removing an index

1. Check the statistics reset time
2. Check constraints and dependencies
3. Review application and reporting SQL
4. Consider seasonal use and **standbys**
5. Check plans
6. Make the change reversible

---
layout: section
---

# 5. Replication, WAL, checkpoints

---

# pg_stat_replication

```sql
SELECT application_name, client_addr, state, sync_state,
       sent_lsn, write_lsn, flush_lsn, replay_lsn,
       write_lag, flush_lag, replay_lag,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS bytes_behind
FROM pg_stat_replication;
```

Run on the primary. Measuring from the current LSN includes WAL not yet sent.

---

# Limits and the standby side

- A disconnected standby simply disappears: alert on the expected count
- Lag times can be NULL when idle and caught up
- Bytes and time answer different questions

```sql
-- on the standby
SELECT status, latest_end_lsn, latest_end_time FROM pg_stat_wal_receiver;
SELECT pg_last_wal_receive_lsn(), pg_last_wal_replay_lsn(),
       pg_last_xact_replay_timestamp();
```

---

# Slots and archiving

```sql
SELECT slot_name, active, wal_status,
       pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) AS retained
FROM pg_replication_slots;

SELECT archived_count, failed_count, last_archived_time,
       last_failed_wal, last_failed_time
FROM pg_stat_archiver;
```

Run the slot query on the primary.

---

# pg_stat_wal

```sql
SELECT wal_records, wal_fpi, wal_bytes, wal_buffers_full, stats_reset
FROM pg_stat_wal;
```

- Sample `wal_bytes` for the generation rate
- A rising `wal_buffers_full` deserves a look
- PostgreSQL 18 removed `wal_write`, `wal_sync` and their times: use `pg_stat_io`
- Never delete files from `pg_wal`

---

# Checkpoint and background writer

```sql
SELECT * FROM pg_stat_bgwriter;       -- all versions
SELECT * FROM pg_stat_checkpointer;   -- 17+
```

- Up to 16, checkpoint counters are in `pg_stat_bgwriter`
- Watch requested versus timed checkpoints, write and sync time
- Do not tune from one counter

---
layout: section
---

# 6. pg_stat_statements

---

# Enable

```ini
shared_preload_libraries = 'pg_stat_statements'   # keep existing entries
```

```sql
-- after a restart
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT name, default_version, installed_version
FROM pg_available_extensions WHERE name = 'pg_stat_statements';
```

---

# Top queries

```sql
SELECT queryid, calls, total_exec_time, mean_exec_time,
       max_exec_time, rows, shared_blks_read, shared_blks_hit,
       left(query, 100) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC     -- or mean_exec_time, calls,
LIMIT 20;                         -- shared_blks_read
```

Total time shows impact; mean time shows slow individual runs.

---

# Reset and privacy

```sql
SELECT pg_stat_statements_reset();   -- discards history
```

- Arguments can limit the reset to a user, database or query
- Query text can contain sensitive literals, for example in utility statements

---

# Optimization workflow

1. Find high-impact query IDs
2. Compare total, mean, calls
3. Check rows and blocks
4. Get representative SQL
5. `EXPLAIN`
6. `EXPLAIN ANALYZE` only if safe to run
7. Review indexes and statistics
8. Test outside production
9. Compare
10. Monitor

---
layout: section
---

# 7. Locks and deadlocks

---

# Inspect locks

```sql
SELECT l.pid, a.usename, l.locktype, l.mode, l.granted,
       l.relation::regclass AS relation, a.state,
       left(a.query, 100) AS query
FROM pg_locks l
LEFT JOIN pg_stat_activity a ON a.pid = l.pid
ORDER BY l.granted, l.pid;
```

`relation` is NULL for some lock types.

---

# Blocker and waiter

```sql
SELECT w.pid AS waiting_pid, w.query AS waiting_query,
       b.pid AS blocking_pid, b.state AS blocking_state,
       now() - b.xact_start AS blocking_age,
       b.query AS blocking_query
FROM pg_stat_activity w
CROSS JOIN LATERAL unnest(pg_blocking_pids(w.pid)) AS u(pid)
JOIN pg_stat_activity b ON b.pid = u.pid;
```

A blocker's `query` is its **last** statement. A prepared transaction appears as PID 0, which this join drops.

---

# Cancel or terminate

```sql
SELECT pg_cancel_backend(12345);      -- cancel the running statement
SELECT pg_terminate_backend(12345);   -- end the session
```

- Cancel does **nothing** to an idle-in-transaction blocker
- Termination rolls back the open transaction
- Confirm the PID, owner and impact first
- Then check that the chain cleared

---

# A deadlock

| Step | Session A | Session B |
|---|---|---|
| 1 | `BEGIN;` update row 1 |  |
| 2 |  | `BEGIN;` update row 2 |
| 3 | update row 2: waits |  |
| 4 |  | update row 1: deadlock |

```text
ERROR:  deadlock detected
DETAIL:  Process ... waits for ShareLock on transaction ...
```

One transaction is aborted (SQLSTATE `40P01`).

---

# Find and prevent

```sql
SELECT datname, deadlocks, stats_reset FROM pg_stat_database
ORDER BY deadlocks DESC;
```

- Lock rows in a consistent order
- Keep transactions short, with no user interaction
- Retry the **whole** transaction, with limits and backoff
- Take care with external side effects

---
layout: section
---

# 8. Long queries and idle transactions

---

# Long-running queries

```sql
SELECT pid, usename, application_name,
       now() - query_start AS duration,
       wait_event_type, wait_event, left(query, 300) AS query
FROM pg_stat_activity
WHERE state = 'active'
  AND pid <> pg_backend_pid()
  AND now() - query_start > interval '5 minutes'
ORDER BY query_start;
```

Long is not always bad: reports and batches can be legitimate.

---

# Timeouts

| Setting | Limits |
|---|---|
| `statement_timeout` | One statement's duration |
| `lock_timeout` | Waiting for a lock |
| `idle_in_transaction_session_timeout` | Idle time inside a transaction |
| `transaction_timeout` | Whole transaction (17+) |

```sql
ALTER ROLE app_user SET statement_timeout = '30s';
```

Scope to roles or databases; avoid blanket global values.

---

# Diagnose a slow query

1. Waiting, or using CPU or I/O?
2. Which application and SQL?
3. Blocked?
4. Execution plan
5. Statistics and indexes
6. Storage and memory
7. Compare with history
8. Test the change

---

# Idle in transaction

```sql
SELECT pid, usename, application_name, state,
       now() - xact_start   AS xact_age,
       now() - state_change AS idle_for,
       backend_xmin, left(query, 200) AS last_query
FROM pg_stat_activity
WHERE state LIKE 'idle in transaction%'
ORDER BY xact_start;
```

It keeps its locks. It delays cleanup if it holds a snapshot or has written.

---

# Causes and fixes

<div class="grid grid-cols-2 gap-8">
<div>

## Causes

- Forgotten commit
- User think-time
- Pool returns open connections
- Missing rollback on errors
- Paused batch jobs

</div>
<div>

## Fixes

- Transaction context managers
- Finish promptly
- Pool cleanup
- Timeout and alerts
- Fix the application

</div>
</div>

```ini
idle_in_transaction_session_timeout = '5min'   # ends the session
```

---
layout: section
---

# 9. Health checks

---

# Five kinds of health

| Check | Question |
|---|---|
| Liveness | Does it respond? |
| Readiness | Can the application use it in its role? |
| Performance | Are latency and resources acceptable? |
| Data protection | Backups, archiving, replication working? |
| Capacity | Disk, memory and connection headroom? |

---

# Connectivity and role

```bash
pg_isready -h 127.0.0.1 -p 5432
psql -X -d postgres -c "SELECT now(), version();"
```

```sql
SELECT current_database(), current_user, pg_is_in_recovery();

SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database WHERE datallowconn
ORDER BY pg_database_size(datname) DESC;
```

`pg_isready` does not check credentials or that a query works.

---

# Backup health

- Job completed
- Integrity verified
- Needed WAL available
- Retention met
- Independent, off-host copy
- Restore tested
- RTO and RPO met

A successful backup command is not enough.

---

# Check frequency

| Every | Check |
|---|---|
| Seconds | Availability and connection |
| 1–5 minutes | Connections, replication |
| 5–15 minutes | Workload and resources |
| Daily | Capacity, backups, maintenance |
| Periodically | Restore and DR tests |

---
layout: section
---

# 10. Disk and memory

---

# Disk and I/O

```bash
df -h
du -sh /path/to/PGDATA
iostat -xz 1
vmstat 1
pidstat -d 1
```

Throughput, IOPS, latency, queue depth, utilisation, errors.

---

# Memory

```bash
free -h
vmstat 1
swapon --show
```

```sql
SHOW shared_buffers;        SHOW work_mem;
SHOW maintenance_work_mem;  SHOW effective_cache_size;
SHOW huge_pages;
```

`effective_cache_size` is a planner hint, not an allocation. Watch swap **activity** with `vmstat` (`si`, `so`).

---

# Filesystems and relations

- Data, WAL, logs, temporary tablespaces, archive, backups
- A full data or WAL filesystem stops the database

```sql
SELECT relname,
  pg_size_pretty(pg_relation_size(relid))       AS heap_size,
  pg_size_pretty(pg_indexes_size(relid))        AS indexes_size,
  pg_size_pretty(pg_total_relation_size(relid)) AS total_size
FROM pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 20;
```

---
layout: section
---

# 11. Alerting

---

# Good alerts

- Actionable
- Clear threshold or rate
- Persistent enough to avoid noise
- Owned and routed
- Linked to a runbook
- Tested

---
zoom: 0.9
---

# What to alert on

| Category | Signal |
|---|---|
| Availability | Endpoint unreachable |
| Connections | Near capacity |
| Latency, locks | Above objective; persistent blocking |
| Transactions | Long or idle |
| Replication, WAL | Lag, archive failures, retained WAL |
| Storage, memory | Filling up; swapping |
| Vacuum, XID | Falling behind; age near limit |
| Backups, logs | Missed backup; FATAL or PANIC |

---

# Alert queries

```sql
-- long transactions
SELECT pid, usename, state, now() - xact_start AS age
FROM pg_stat_activity
WHERE backend_type = 'client backend'
  AND now() - xact_start > interval '10 minutes';

-- blocked sessions
SELECT pid, pg_blocking_pids(pid) AS blockers, left(query, 200)
FROM pg_stat_activity
WHERE cardinality(pg_blocking_pids(pid)) > 0;
```

---

# Severity

| Level | Examples |
|---|---|
| Critical | Service down, storage nearly full, wraparound risk |
| Warning | High connections, growing lag, stale maintenance |
| Info | Maintenance done, expected failover |

---

# Prometheus and Grafana

```mermaid {scale: 0.85}
flowchart LR
  P[PostgreSQL] --> E[Exporter] --> R[Prometheus]
  R --> G[Grafana]
  R --> A[Alertmanager] --> N[Email, chat, webhook]
```

Metric names vary by exporter version: check them before writing rules.

---

# Alert lifecycle

1. Define the risk
2. Pick a reliable metric
3. Baseline
4. Warning and critical levels
5. `for` duration
6. Labels and owner
7. Runbook
8. Test
9. Tune
10. Update after incidents

---
layout: section
---

# 12. Incidents and labs

---

# Method

<div class="grid grid-cols-2 gap-8">
<div>

1. Confirm symptom and scope
2. When did it start?
3. Reachable?
4. Logs
5. Sessions and waits
6. Connections, transaction age

</div>
<div>

7. Database statistics
8. Replication and WAL
9. CPU, memory, disk, network
10. Likely cause
11. Smallest safe fix
12. Validate and watch

</div>
</div>

---

# Not accepting connections

```bash
pg_isready -h 127.0.0.1 -p 5432
sudo systemctl status 'postgresql*'
```

- Logs, port binding, disk space
- Authentication, connection limit, recovery state
- Connection limit: review pools and leaks before raising it

---

# Database is slow

1. Active queries and waits
2. Blocking
3. `pg_stat_statements`
4. Plans
5. Table and index statistics
6. Temporary files
7. CPU and memory
8. Disk latency
9. Replication or sync commit waits
10. Recent changes

---

# High CPU or I/O

<div class="grid grid-cols-2 gap-8">
<div>

## CPU

- Expensive plans
- High concurrency
- Repeated parsing and queries
- Sorts and hashes
- Maintenance
- Connection churn

</div>
<div>

## I/O

- Large scans
- Temporary files
- Checkpoints and WAL
- Autovacuum
- Backups

A low hit ratio alone proves nothing.

</div>
</div>

---

# Disk full

1. Which filesystem?
2. Data, WAL, logs, temp or backups?
3. Logs and archive status
4. Replication slots
5. Active workload
6. Add space or remove **unrelated** files
7. Never delete inside `pg_wal` or relation storage
8. Confirm recovery and writes

---

# Replication lag, restarts

<div class="grid grid-cols-2 gap-8">
<div>

## Lag

- Network
- Standby I/O and replay
- Long standby queries
- WAL receiver state

</div>
<div>

## Unexpected restart

- Logs before and after
- OOM killer, kernel log
- Disk errors
- Recent changes
- Crash recovery

Do not keep restarting blindly.

</div>
</div>

---

# Incident record

<div class="grid grid-cols-2 gap-8">
<div>

- ID and time
- Service and user impact
- Symptoms and alerts
- Timeline
- Evidence

</div>
<div>

- Root cause
- Mitigation
- Permanent fix
- Validation
- Owner and date

</div>
</div>

---
zoom: 0.85
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Logging | 10 | Locks |
| 2 | Rotation | 11 | Deadlock |
| 3 | Connections | 12 | Long query |
| 4 | pg_stat_database | 13 | Idle transaction |
| 5 | Table statistics | 14 | Health checks |
| 6 | Index statistics | 15 | Disk and memory |
| 7 | Replication | 16 | Alerting |
| 8 | WAL and checkpoints | 17 | Incident simulation |
| 9 | pg_stat_statements |  |  |

---

# Checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Endpoint and connections
- Logs, rotation, retention
- Long and blocked sessions
- Statistics reset times
- Temporary files and vacuum

</div>
<div>

- Replication, slots, archiving
- CPU, memory, disk, network
- Backups and restore tests
- Alerts tested and owned
- Incidents recorded

</div>
</div>

---
layout: center
class: text-center
---

# Next: Module 13

## Security and Access Control

[PostgreSQL documentation](https://www.postgresql.org/docs/)
