---
theme: default
title: PostgreSQL Vacuum and Autovacuum
info: Module 11 - MVCC, dead tuples, freezing, bloat and troubleshooting
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Vacuum and Autovacuum

Module 11 · MVCC, dead tuples, freezing, bloat and troubleshooting

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

How PostgreSQL removes old row versions, reuses space, keeps planner statistics fresh and prevents transaction ID wraparound.

Vacuum is routine maintenance, not optional cleanup.

Lab: a disposable instance. Never disable autovacuum globally.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. MVCC
2. Dead tuples
3. VACUUM
4. VACUUM FULL
5. ANALYZE
6. Autovacuum

</div>
<div>

7. Thresholds and tuning
8. Freezing and wraparound
9. Visibility and free space maps
10. Bloat
11. Monitoring
12. Troubleshooting and labs

</div>
</div>

---
layout: section
---

# 1. MVCC

---

# Multi-Version Concurrency Control

- An `UPDATE` writes a **new** row version; a `DELETE` marks the old one
- Each statement or transaction sees a consistent snapshot
- Readers and writers rarely block each other
- Cost: old versions must be cleaned up later

---

# Row versions

```text
Before UPDATE     version A: status = pending

After UPDATE      version A: status = pending   (old)
                  version B: status = active    (new)

No snapshot can need A any more
                  VACUUM may remove A
```

`xmin` marks the inserting transaction, `xmax` the deleting or locking one. Neither alone proves visibility.

---

# Why VACUUM is needed

- Dead space piles up; tables and indexes grow
- Scans read more pages
- Transaction ID age rises
- The visibility map goes stale
- Wraparound protection becomes urgent

---

# What holds cleanup back

| Holder | Look in |
|---|---|
| Running statements and `REPEATABLE READ` transactions | `pg_stat_activity.backend_xmin` |
| Transactions that have written | `pg_stat_activity.backend_xid` |
| Replication slots | `pg_replication_slots` |
| Standby feedback | `pg_stat_replication.backend_xmin` |
| Prepared transactions | `pg_prepared_xacts` |

---

# Idle in transaction

| Session state | Held back vacuum? |
|---|---|
| `READ COMMITTED`, only read, now idle | No |
| `REPEATABLE READ`, after a query | Yes, until it ends |
| A long-running statement | Yes, while it runs |
| Any transaction that wrote | Yes, until it ends |

Idle transactions still hold locks. For labs that must block cleanup:

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT count(*) FROM customers;   -- takes the snapshot; leave open
```

---
layout: section
---

# 2. Dead tuples

---

# Dead tuples

- A version no transaction can see any more
- Come from `UPDATE`, `DELETE` and rolled-back writes
- Vacuum makes the space **reusable inside the table**
- The file usually does not shrink

---

# Estimate them

```sql
SELECT relname, n_live_tup, n_dead_tup, n_mod_since_analyze,
       last_vacuum, last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC;
```

Counters are estimates and can be reset.

---

# Why they accumulate

<div class="grid grid-cols-2 gap-8">
<div>

- Heavy updates and deletes
- Old snapshots
- Thresholds too high
- Too few or throttled workers

</div>
<div>

- Slow storage
- Lock conflicts
- Huge tables on default scale factors
- Autovacuum off for the table

</div>
</div>

---
layout: section
---

# 3. VACUUM

---

# Commands

```sql
VACUUM public.orders;
VACUUM (VERBOSE) public.orders;
VACUUM (VERBOSE, ANALYZE) public.orders;
VACUUM (FREEZE, VERBOSE) public.orders;
```

`FREEZE` freezes as much as possible; it costs more I/O.

---

# Does and does not

<div class="grid grid-cols-2 gap-8">
<div>

## Does

- Removes dead versions when safe
- Frees space for reuse
- Updates visibility and free space maps
- Cleans indexes
- Freezes old rows

</div>
<div>

## Does not

- Compact the whole table
- Usually return space to the OS
- Fully compact indexes
- Replace backups

</div>
</div>

It can truncate empty pages at the **end** of a table, which needs a brief exclusive lock.

---

# Read the verbose output

```text
tuples: 0 removed, 11000 remain, 1000 are dead but not yet removable
removable cutoff: 731, which was 1 XIDs old when operation ended
```

- **dead but not yet removable:** something holds an old snapshot
- Find the holder before changing any threshold

---

# Locks and cost

- Reads and writes continue; most DDL waits or conflicts
- An ordinary autovacuum is cancelled when another session needs a conflicting lock
- An anti-wraparound autovacuum is **not** cancelled
- `vacuum_cost_delay` and `vacuum_cost_limit` throttle I/O

---
layout: section
---

# 4. VACUUM FULL

---

# VACUUM FULL

```sql
VACUUM FULL public.orders;
```

|  | VACUUM | VACUUM FULL |
|---|---|---|
| Lock | Reads and writes continue | Access exclusive |
| Result | Space reusable | Table and indexes rewritten |
| Disk needed | Little | Room for a copy |
| Use | Routine | Rare, planned |

---

# Before running it

1. Confirm the bloat
2. Confirm free disk space
3. Check size and workload
4. Agree the downtime
5. Schedule a window
6. Verify backups
7. Watch locks and I/O
8. Validate the application

---

# Alternatives

- Better autovacuum settings
- `REINDEX CONCURRENTLY` for index-only problems
- Online rewrite tools such as `pg_repack` (test first)
- Partitioning and dropping old partitions
- Less churn in the application
- PostgreSQL 19: `REPACK (CONCURRENTLY)`

---
layout: section
---

# 5. ANALYZE

---

# ANALYZE

```sql
ANALYZE public.orders;
ANALYZE public.orders (customer_id, status, created_at);
```

Collects: distinct values, null fraction, common values, histograms, correlation. The planner uses them to estimate rows.

Autovacuum does **not** analyze partitioned parents or temporary tables.

---

# Inspect and tune

```sql
SELECT attname, null_frac, n_distinct, most_common_vals
FROM pg_stats
WHERE schemaname = 'public' AND tablename = 'orders';

ALTER TABLE public.orders ALTER COLUMN status SET STATISTICS 500;

CREATE STATISTICS orders_customer_status_stats
  (dependencies, ndistinct, mcv)
  ON customer_id, status FROM public.orders;

ANALYZE public.orders;
```

---

# VACUUM ANALYZE

```sql
VACUUM (ANALYZE) public.orders;
VACUUM (ANALYZE);                 -- whole database
```

- Vacuum cleans; analyze collects statistics: neither replaces the other
- Useful after big loads or changes

---
layout: section
---

# 6. Autovacuum

---

# Architecture

```mermaid {scale: 0.8}
flowchart LR
  S[Statistics counters] --> L[Autovacuum launcher]
  L --> W1[Worker: VACUUM]
  L --> W2[Worker: ANALYZE]
  W1 --> R[Maps and statistics updated]
  W2 --> R
```

The launcher starts workers per database; each worker picks tables that crossed a threshold.

---

# Inspect

```sql
SHOW autovacuum;

SELECT pid, backend_type, state, wait_event, query
FROM pg_stat_activity
WHERE backend_type LIKE 'autovacuum%';

SELECT name, setting, unit, context, pending_restart
FROM pg_settings WHERE name LIKE 'autovacuum%' ORDER BY name;
```

---
zoom: 0.9
---

# Key settings

| Parameter | Purpose |
|---|---|
| `autovacuum_max_workers` | Concurrent workers |
| `autovacuum_naptime` | Pause between launcher rounds |
| `..._vacuum_threshold` / `_scale_factor` | Vacuum trigger |
| `..._analyze_threshold` / `_scale_factor` | Analyze trigger |
| `..._vacuum_cost_limit` / `_delay` | Throttling |
| `autovacuum_work_mem` | Memory per worker |
| `autovacuum_freeze_max_age` | Forces anti-wraparound vacuum |

---

# Example configuration

```ini
autovacuum = on
autovacuum_max_workers = 5        # restart needed up to 17
autovacuum_naptime = '30s'
autovacuum_vacuum_scale_factor = 0.05
autovacuum_analyze_scale_factor = 0.02
```

Illustrative. Workers **share** the cost limit, so more workers without a higher limit each run slower.

PostgreSQL 18+: `max_workers` can be reloaded, up to `autovacuum_worker_slots`.

---
layout: section
---

# 7. Thresholds and tuning

---

# Formulas

```text
vacuum trigger  = vacuum_threshold  + vacuum_scale_factor  x rows
analyze trigger = analyze_threshold + analyze_scale_factor x rows
```

- Vacuum compares **dead** tuples; analyze compares **changed** tuples
- `rows` is the estimate in `pg_class.reltuples`
- PostgreSQL 18+ caps the vacuum trigger with `autovacuum_vacuum_max_threshold`
- Crossing it does not mean vacuum starts at once

---

# Worked example

| Rows | Scale factor | Dead tuples to trigger |
|---|---|---|
| 10,000,000 | 0.2 (default) | 2,000,050 |
| 10,000,000 | 0.05 | 500,050 |
| 10,000,000 | 0.02 | 200,050 |
| 1,000 | 0.2 | 250 |

Base threshold 50. Large tables wait a long time; on small ones the base matters.

---

# Insert-triggered vacuum

- `autovacuum_vacuum_insert_threshold`
- `autovacuum_vacuum_insert_scale_factor`
- PostgreSQL 13+
- Sets visibility bits and freezes insert-only tables

---

# Per-table settings

```sql
ALTER TABLE public.orders SET (
  autovacuum_vacuum_threshold     = 1000,
  autovacuum_vacuum_scale_factor  = 0.02,
  autovacuum_analyze_threshold    = 500,
  autovacuum_analyze_scale_factor = 0.01
);

SELECT c.oid::regclass AS table_name, c.reloptions
FROM pg_class c
WHERE c.reloptions IS NOT NULL AND c.relkind IN ('r','m');
```

`pg_tables` has no `reloptions` column: use `pg_class`.

---

# Change process

1. Measure churn
2. Look at current autovacuum activity
3. Find tables accumulating dead tuples
4. Rule out old snapshots
5. Check I/O headroom
6. Change one table or setting
7. Watch frequency and duration
8. Check bloat and queries over time

---
layout: section
---

# 8. Freezing and wraparound

---

# Why freeze

- Transaction IDs are 32-bit and compared in a circle
- Freezing marks old rows as visible to everyone
- Without it, old rows would appear to be in the future
- Vacuum does this; anti-wraparound vacuum runs **even if autovacuum is off**

---

# Settings

```sql
SHOW vacuum_freeze_min_age;
SHOW vacuum_freeze_table_age;
SHOW autovacuum_freeze_max_age;   -- default 200 million
SHOW vacuum_failsafe_age;         -- default 1.6 billion
```

Multixacts (shared row locks) have matching `..._multixact_...` settings.

---

# Age by database and table

```sql
SELECT datname, age(datfrozenxid) AS xid_age,
       mxid_age(datminmxid) AS mxid_age
FROM pg_database ORDER BY 2 DESC;

SELECT c.oid::regclass AS table_name,
       greatest(age(c.relfrozenxid), age(t.relfrozenxid)) AS xid_age
FROM pg_class c
LEFT JOIN pg_class t ON t.oid = c.reltoastrelid
WHERE c.relkind IN ('r','m')
ORDER BY 2 DESC LIMIT 20;
```

The TOAST table has its own age.

---

# Emergency response

- Find the oldest databases and tables; read the logs
- Check workers, old transactions, slots and prepared transactions
- Make sure disk and I/O allow the vacuum to finish
- Run `VACUUM` on the oldest tables, **not** `VACUUM FULL`
- Watch the age fall; escalate early

Near the limit the server refuses commands that need a new transaction ID.

---
layout: section
---

# 9. Visibility and free space maps

---

# Visibility map

| Bit | Meaning | Benefit |
|---|---|---|
| All-visible | Everyone sees every row on the page | Index-only scans; vacuum can skip |
| All-frozen | Every row on the page is frozen | No more freezing work |

Vacuum sets the bits; a write to the page clears them.

---

# Inspect the visibility map

```sql
CREATE EXTENSION IF NOT EXISTS pg_visibility;
SELECT * FROM pg_visibility_map_summary('public.orders');

EXPLAIN (ANALYZE, BUFFERS)
SELECT customer_id, order_date FROM orders WHERE customer_id = 100;
```

For an index-only scan, watch `Heap Fetches`.

---

# Free space map

```sql
CREATE EXTENSION IF NOT EXISTS pg_freespacemap;
SELECT * FROM pg_freespace('public.orders'::regclass) LIMIT 20;
```

- Approximate free space per page
- Lets inserts and updates reuse pages
- Vacuum keeps it current
- Free space inside a file is not free disk space

---
layout: section
---

# 10. Bloat

---

# Table bloat

- Extra space beyond what live rows and reuse need
- A high dead-tuple estimate is **not** the same thing
- Causes: churn, old snapshots, weak vacuum, no room for HOT updates

```sql
SELECT relname, n_live_tup, n_dead_tup,
  round(100.0 * n_dead_tup / nullif(n_live_tup + n_dead_tup, 0), 2)
    AS est_dead_pct
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;
```

---

# Sizes

```sql
SELECT relname,
  pg_size_pretty(pg_relation_size(relid))       AS heap_size,
  pg_size_pretty(pg_indexes_size(relid))        AS index_size,
  pg_size_pretty(pg_total_relation_size(relid)) AS total_size
FROM pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC;
```

---

# Fillfactor and remediation

```sql
ALTER TABLE public.orders SET (fillfactor = 85);
```

- Leaves room for HOT updates; affects pages written from now on
- Fix long transactions and thresholds first
- Reduce needless updates; avoid indexing often-updated columns
- Rewrite only when measured bloat justifies it

---

# Index bloat

```sql
REINDEX INDEX public.idx_orders_customer_id;
REINDEX INDEX CONCURRENTLY public.idx_orders_customer_id;

CREATE INDEX idx_orders_customer_date
  ON public.orders (customer_id, order_date) WITH (fillfactor = 90);
```

- Causes: churn, random inserts, page splits, old snapshots
- Size alone is not bloat
- Plan for locks, disk space and WAL to replicas

---
layout: section
---

# 11. Monitoring

---

# Table history

```sql
SELECT relname, n_dead_tup, n_mod_since_analyze,
       last_autovacuum, last_autoanalyze,
       vacuum_count, autovacuum_count
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;
```

---

# Progress

```sql
SELECT pid, datname, relid::regclass AS relation, phase,
       heap_blks_total, heap_blks_scanned, heap_blks_vacuumed,
       index_vacuum_count
FROM pg_stat_progress_vacuum;
```

- `VACUUM FULL` reports in `pg_stat_progress_cluster`
- Run `regclass` in the same database as the table

---

# Logging and alerts

```ini
log_autovacuum_min_duration = '1s'   # default 10 min since PostgreSQL 15
```

## Alert on

- XID and multixact age
- Old transactions and slots
- Fast dead-tuple growth
- Tables not vacuumed for too long
- Repeated cancellations
- Disk space

---

# Dashboard

<div class="grid grid-cols-2 gap-8">
<div>

- Dead tuples by table
- Last autovacuum and analyze
- Workers and progress
- XID age

</div>
<div>

- Table and index size
- Long transactions
- Autovacuum log events
- Storage I/O and free space

</div>
</div>

Metric names depend on the exporter version.

---
layout: section
---

# 12. Troubleshooting and labs

---
zoom: 0.9
---

# Dead tuples keep growing

| Check | Fix |
|---|---|
| Threshold reached? | Lower the table's scale factor |
| Old snapshot, slot, standby | End or remove the holder |
| Workers busy | More workers **and** cost budget |
| Throttled | Raise cost limit or lower delay |
| Cancelled often | Find the conflicting DDL or locks |
| Disabled on table | Re-enable |

---

# Locks

```sql
SELECT a.pid, l.relation::regclass, l.mode, l.granted,
       a.backend_type, pg_blocking_pids(a.pid) AS blocked_by
FROM pg_locks l JOIN pg_stat_activity a USING (pid)
WHERE l.relation IS NOT NULL
ORDER BY 2;
```

Terminating a session rolls back its work: follow your policy.

---

# Still large after VACUUM?

- Expected: space is reused, the file usually stays
- The same is true of indexes
- Measure growth over time before rewriting
- Never delete files or edit catalogs by hand

---

# Incident workflow

1. Identify database and table
2. Dead tuples and size
3. Settings and reloptions
4. Workers and progress
5. Old snapshots, slots
6. XID and multixact age
7. Disk and I/O
8. Logs
9. Remediate safely
10. Verify

---

# PostgreSQL 19 changes

- `REPACK` replaces `VACUUM FULL` and `CLUSTER`; old commands still work
- `REPACK (CONCURRENTLY)` does not block reads and writes
- Autovacuum can vacuum indexes in parallel and orders tables by score
- Wraparound warnings start at 100 million IDs left (was 40 million)
- `log_autoanalyze_min_duration` is now separate
- Table scans can mark pages all-visible

[Release notes](https://www.postgresql.org/docs/current/release-19.html)

---
zoom: 0.85
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | MVCC versions | 9 | Free space map |
| 2 | Dead tuples | 10 | Table bloat |
| 3 | VACUUM vs FULL | 11 | Index bloat |
| 4 | Statistics | 12 | Blocked cleanup |
| 5 | Thresholds | 13 | High-churn table |
| 6 | Workers | 14 | Monitoring |
| 7 | XID age | 15 | Incident tabletop |
| 8 | Visibility map | 16 | Health review |

Labs 1 and 12: use `REPEATABLE READ` for the open transaction.

---

# Checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Long transactions and slots watched
- XID and multixact age alerted
- Autovacuum on and logged
- High-churn tables tuned

</div>
<div>

- Statistics fresh
- Bloat diagnosed from evidence
- `VACUUM FULL` only when planned
- Runbook and tested changes

</div>
</div>

---
layout: center
class: text-center
---

# Next: Module 12

## Security and Access Control

[PostgreSQL documentation](https://www.postgresql.org/docs/)
