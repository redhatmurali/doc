---
theme: default
title: PostgreSQL Performance Tuning
info: Module 10 - plans, indexes, memory, slow queries and benchmarking
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Performance Tuning

Module 10 · plans, indexes, memory, slow queries and benchmarking

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Investigate slow systems, read execution plans, design indexes, tune memory and background work, and benchmark changes safely.

**Tuning is evidence-based:** baseline, one change, measure, verify.

Lab: a disposable instance with representative data.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Fundamentals
2. Finding expensive SQL
3. EXPLAIN
4. Planner statistics
5. Scans
6. Joins

</div>
<div>

7. Index types and design
8. Bloat and maintenance
9. Memory
10. Checkpoint, WAL, autovacuum
11. Slow queries and rewrites
12. Benchmarking and labs

</div>
</div>

---
layout: section
---

# 1. Fundamentals

---

# What performance means

| Dimension | Meaning |
|---|---|
| Latency | Time per operation |
| Throughput | Work per unit of time |
| Concurrency | Operations at once |
| Efficiency | CPU, memory, I/O, network |
| Predictability | Stable at normal and peak load |

A faster query that returns different rows is not an optimization.

---
zoom: 0.85
---

# Symptom to investigation

| Symptom | Look at |
|---|---|
| Slow query | Plan, data volume, indexes, statistics |
| High CPU | Expressions, scans, joins, concurrency |
| Disk latency | Random I/O, checkpoints, storage |
| Memory pressure | Concurrency, sorts, hashes, OS cache |
| Temporary files | Spills, `work_mem`, query shape |
| Table growth | Dead tuples, vacuum, bloat |
| Plan regression | Statistics, parameters, distribution |
| Replica lag | WAL volume, standby I/O, replay |

---

# Investigation framework

```mermaid {scale: 0.55}
flowchart LR
  A[Define symptom] --> B[Baseline] --> C[Find bottleneck] --> D[Inspect SQL and plan]
  D --> E[Hypothesis] --> F[One change] --> G[Benchmark] --> H[Validate and document]
```

A symptom is evidence, not a diagnosis.

---

# Baseline and workload

<div class="grid grid-cols-2 gap-8">
<div>

## Collect

- Version and settings
- CPU, memory, storage latency
- Connections, latency, throughput
- WAL and checkpoints, autovacuum
- Waits, locks, sizes, lag

</div>
<div>

## Workload type

- OLTP: short transactions
- OLAP: large scans and joins
- Mixed
- Batch
- Reporting

Tune for the real workload.

</div>
</div>

---
layout: section
---

# 2. Finding expensive SQL

---

# Know the query

- Exact SQL and parameter ranges
- Frequency; typical and worst latency
- Rows returned, tables and indexes
- Transaction context, timeouts, retries

One parameter can be fast and another slow.

---

# pg_stat_statements

```ini
shared_preload_libraries = 'pg_stat_statements'   # restart needed
```

```sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT queryid, calls, total_exec_time, mean_exec_time, rows,
       shared_blks_hit, shared_blks_read, temp_blks_written,
       left(query, 80) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 20;
```

Columns differ between versions. Do not reset statistics just to tidy a dashboard.

---

# Rank more than one way

<div class="grid grid-cols-2 gap-8">
<div>

- Total execution time
- Mean and maximum time
- Calls

</div>
<div>

- Shared blocks read
- Temporary blocks written
- Planning time (`track_planning`, off by default)

</div>
</div>

A cheap query run millions of times can cost more than a rare slow one.

---

# Active sessions and waits

```sql
SELECT pid, usename, state, wait_event_type, wait_event,
       now() - query_start AS query_age, left(query, 200) AS query
FROM pg_stat_activity
WHERE state <> 'idle' ORDER BY query_start;

SELECT wait_event_type, wait_event, count(*)
FROM pg_stat_activity WHERE state = 'active'
GROUP BY 1, 2 ORDER BY 3 DESC;
```

Sample repeatedly; one snapshot misleads.

---

# Who is blocking whom

```sql
SELECT pid, pg_blocking_pids(pid) AS blocked_by,
       wait_event_type, left(query, 100) AS query
FROM pg_stat_activity
WHERE cardinality(pg_blocking_pids(pid)) > 0;
```

Row-lock waits appear in `pg_locks` as waits on a transaction ID, so `relation` is empty there.

---
layout: section
---

# 3. EXPLAIN

---

# EXPLAIN versus ANALYZE

```sql
EXPLAIN SELECT * FROM orders WHERE customer_id = 100;         -- plan only
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 100; -- runs it

BEGIN;
EXPLAIN ANALYZE UPDATE orders SET status = 'x' WHERE order_id = 1;
ROLLBACK;
```

**Warning:** `ANALYZE` executes the statement. Rollback does not undo sequence advances or remove the load and locks.

---

# Options

```sql
EXPLAIN (ANALYZE, BUFFERS, VERBOSE, SETTINGS, WAL)
SELECT * FROM orders WHERE customer_id = 100;

EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT * FROM orders WHERE customer_id = 100;
```

- Availability depends on the version
- From PostgreSQL 18, `ANALYZE` includes buffer counts by default
- `TIMING OFF` lowers instrumentation overhead

---

# Reading a node

```text
Index Scan using idx on orders
  (cost=0.42..8.44 rows=10 width=40)
  (actual time=0.03..0.05 rows=12 loops=1)
  Buffers: shared hit=4 read=1
```

- Cost is in arbitrary units, **not** milliseconds
- Compare estimated and actual rows
- Time and rows are per loop: multiply by `loops`
- `read` means not in shared buffers; the OS cache may still have served it

---

# Common mistakes

<div class="grid grid-cols-2 gap-8">
<div>

- Cost treated as time
- Row estimate errors ignored
- Different parameters compared
- Sequential scan assumed bad

</div>
<div>

- Index scan assumed better
- Loops ignored
- Temporary I/O ignored
- Only the top node read

</div>
</div>

---
layout: section
---

# 4. Planner statistics

---

# Plan tree

```text
        Aggregate
            |
         Hash Join
        /         \
   Seq Scan       Hash
                    |
                 Seq Scan
```

Read from the leaves up.

---

# Statistics

```sql
SELECT relname, n_live_tup, n_dead_tup, last_analyze, last_autoanalyze
FROM pg_stat_user_tables ORDER BY n_live_tup DESC;

ANALYZE public.orders;

ALTER TABLE public.orders ALTER COLUMN status SET STATISTICS 500;
ANALYZE public.orders;
```

Statistics are sampled estimates. A higher target costs analyze time.

---

# Extended statistics

```sql
CREATE STATISTICS orders_customer_status_stats
  (dependencies, ndistinct, mcv)
ON customer_id, status FROM public.orders;

ANALYZE public.orders;
```

For correlated columns in the same table.

---

# Why plans change

- Data growth and distribution
- Statistics refresh
- Upgrades and configuration
- Parameter values and prepared statements
- Schema and index changes

Save plans before and after a change.

---
layout: section
---

# 5. Scans

---

# Sequential scan

<div class="grid grid-cols-2 gap-8">
<div>

## Appropriate when

- Much of the table is needed
- The table is small
- The filter is not selective
- An index would cause much random I/O

</div>
<div>

## Unexpected? Check

- Selectivity and statistics
- Casts and functions on columns
- Collation and operator
- Cost settings

</div>
</div>

Do not disable sequential scans as a fix.

---

# Index scan

```sql
CREATE INDEX idx_orders_customer_id ON public.orders (customer_id);
EXPLAIN ANALYZE SELECT * FROM public.orders WHERE customer_id = 100;
```

- Good for selective predicates
- Random heap access
- Provides order
- Costly when many rows match

---

# Index-only scan

```sql
CREATE INDEX idx_orders_customer_cover
  ON public.orders (customer_id) INCLUDE (order_date, total_amount);
```

- All needed columns must be in the index
- The visibility map must mark pages all-visible
- `Heap Fetches` shows how often the heap was still read
- `VACUUM` keeps the map current

---

# Bitmap scan

```sql
CREATE INDEX idx_orders_status ON public.orders (status);
EXPLAIN ANALYZE SELECT * FROM public.orders
WHERE status IN ('pending', 'processing');
```

- `Bitmap Index Scan` → `Bitmap Heap Scan`; `BitmapAnd`, `BitmapOr`
- Medium selectivity; combines indexes
- Lossy blocks (short of `work_mem`) recheck rows

---
layout: section
---

# 6. Joins

---

# Three algorithms

| Join | How | Good when | Watch |
|---|---|---|---|
| Nested loop | Look up inner for each outer row | Small outer, indexed inner | `loops` |
| Hash | Build a table, probe it | Large equality joins | `Batches` above 1 |
| Merge | Walk two sorted inputs | Inputs already ordered | Sort spills |

---

# Examples

```sql
-- likely nested loop: one customer
SELECT c.customer_name, o.order_id FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
WHERE c.customer_id = 100;

-- likely hash join: everything
SELECT c.customer_id, o.order_id FROM customers c
JOIN orders o ON o.customer_id = c.customer_id;

-- merge join is possible: ordered by the key
SELECT c.customer_id, o.order_id FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
ORDER BY c.customer_id;
```

The planner chooses by cost and data; confirm with `EXPLAIN`.

---

# Improving joins

- Filter rows early where the meaning allows
- Index join columns where it helps
- Fix row estimates first
- Return fewer rows and columns
- Hash memory: `work_mem` × `hash_mem_multiplier`
- Do not force a join type globally

---
layout: section
---

# 7. Indexes

---

# Benefits and costs

<div class="grid grid-cols-2 gap-8">
<div>

## Help

- Equality and range
- Joins and ordering
- Uniqueness
- JSONB, full text

</div>
<div>

## Cost

- Storage and cache
- Slower writes, fewer HOT updates
- Vacuum work
- More planning choices

</div>
</div>

---

# Inspect indexes

```sql
SELECT tablename, indexname, indexdef FROM pg_indexes
WHERE schemaname NOT IN ('pg_catalog','information_schema');

SELECT relname, indexrelname, idx_scan,
       pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes
ORDER BY pg_relation_size(indexrelid) DESC;
```

`idx_scan = 0` is not proof: check constraints, rare queries, reset time and **standbys**, which count separately.

---

# Index types

| Type | Best for |
|---|---|
| B-tree | Default: equality, range, order |
| Hash | Equality only |
| GIN | Arrays, JSONB, full text |
| GiST | Ranges, geometry, exclusion constraints |
| BRIN | Huge tables ordered on disk |

---

# B-tree

```sql
CREATE INDEX idx_orders_order_date ON public.orders (order_date);
CREATE UNIQUE INDEX idx_customers_email_unique
  ON public.customers (email);
```

- `=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, `ORDER BY`
- `LIKE 'abc%'` needs `C` collation or `text_pattern_ops`
- Nulls are distinct in a unique index unless `NULLS NOT DISTINCT` (15+)

---

# Hash

```sql
CREATE INDEX idx_customers_email_hash
  ON public.customers USING HASH (email);
```

- Equality only; no order, no unique
- Benchmark against B-tree, the usual choice

---

# GIN

```sql
CREATE INDEX idx_events_payload_gin  ON events USING GIN (payload);
CREATE INDEX idx_events_payload_path ON events
  USING GIN (payload jsonb_path_ops);
CREATE INDEX idx_products_tags_gin   ON products USING GIN (tags);
CREATE INDEX idx_articles_search     ON articles
  USING GIN (to_tsvector('english', coalesce(body, '')));

SELECT * FROM events WHERE payload @> '{"event_type":"login"}';
```

`jsonb_path_ops` is smaller but supports fewer operators. The full-text query must use the same expression.

---

# GiST

```sql
CREATE INDEX idx_reservations_period_gist
  ON reservations USING GIST (reservation_period);

SELECT * FROM reservations
WHERE reservation_period && tstzrange(
  '2026-12-20 10:00+00', '2026-12-20 12:00+00');
```

Geometry (PostGIS), ranges, exclusion constraints.

---

# BRIN

```sql
CREATE INDEX idx_events_created_brin ON events USING BRIN (created_at);

CREATE INDEX idx_events_created_brin_32 ON events
  USING BRIN (created_at) WITH (pages_per_range = 32);
```

- Very small; needs values that follow physical order
- Lossy, so rows are rechecked
- Smaller ranges: bigger index, better filtering

---

# Composite index

```sql
CREATE INDEX idx_orders_customer_status_date
  ON orders (customer_id, status, order_date);
```

| Filter on | Use of the index |
|---|---|
| `customer_id` | Good |
| `customer_id`, `status` | Good |
| `status` only | Poor; 18+ can skip scan if few leading values |

Equality columns first, then range or sort columns. Check for overlap with existing indexes.

---

# Partial index

```sql
CREATE INDEX idx_orders_pending ON orders (created_at)
  WHERE status = 'pending';

SELECT * FROM orders
WHERE status = 'pending'
  AND created_at >= now() - interval '1 day';
```

- The query must imply the index predicate
- A parameter (`status = $1`) may prevent use
- Predicates must be immutable: no `now()`

---

# Expression index

```sql
CREATE INDEX idx_users_lower_email ON users (lower(email));

SELECT * FROM users
WHERE lower(email) = lower('USER@example.com');
```

The query expression must match. Each relevant write computes it. Run `ANALYZE` after creating it.

---
layout: section
---

# 8. Maintenance and bloat

---

# Rebuild and build

```sql
REINDEX INDEX public.idx_orders_customer_id;              -- blocks writes
REINDEX INDEX CONCURRENTLY public.idx_orders_customer_id;
CREATE INDEX CONCURRENTLY idx_orders_created_at ON orders (created_at);
```

- Concurrent forms are slower and cannot run in a transaction block
- A failed build leaves an **invalid** index: check `pg_index.indisvalid` and drop it

---

# Before dropping an index

- Usage over a full business cycle, on all servers
- Does it enforce a constraint?
- Foreign keys and rare queries
- Application dependency
- A rollback plan

---

# Bloat

- MVCC leaves old row versions behind
- Vacuum makes space reusable, usually without shrinking files
- Causes: churn, long transactions, old snapshots, weak autovacuum, fillfactor
- No single built-in bloat percentage; `pgstattuple` measures, at a cost

---

# Inspect

```sql
SELECT relname, n_live_tup, n_dead_tup, last_vacuum, last_autovacuum
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;

SELECT relname,
  pg_size_pretty(pg_relation_size(relid))       AS table_size,
  pg_size_pretty(pg_indexes_size(relid))        AS indexes_size,
  pg_size_pretty(pg_total_relation_size(relid)) AS total_size
FROM pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC;
```

---

# VACUUM and VACUUM FULL

```sql
VACUUM (VERBOSE, ANALYZE) public.orders;
VACUUM FULL public.orders;
```

|  | VACUUM | VACUUM FULL |
|---|---|---|
| Lock | Reads and writes continue | Access exclusive |
| Disk | Little extra | Room for a copy |
| File size | Usually unchanged | Shrinks |

---

# Long transactions

```sql
SELECT pid, usename, state, now() - xact_start AS xact_age,
       left(query, 100) AS query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL ORDER BY xact_start;
```

Old snapshots delay cleanup. Also check replication slots and prepared transactions.

---
layout: section
---

# 9. Memory

---

# shared_buffers

```sql
SELECT name, setting, unit, context, pending_restart
FROM pg_settings WHERE name = 'shared_buffers';
```

- PostgreSQL's page cache, alongside the OS cache
- Common start: about 25% of RAM, then benchmark
- Needs a restart; mind container limits
- A high hit ratio does not prove the system is fast

---

# work_mem

- Memory for **one** sort or hash operation before spilling
- One query can use several; many sessions multiply it
- Hashes may use `work_mem` × `hash_mem_multiplier` (default 2)
- Do not raise it globally for one slow query

---

# Find and fix spills

```sql
SELECT datname, temp_files, pg_size_pretty(temp_bytes), stats_reset
FROM pg_stat_database ORDER BY temp_bytes DESC;

BEGIN;
SET LOCAL work_mem = '128MB';   -- illustrative
EXPLAIN (ANALYZE, BUFFERS)
SELECT customer_id, sum(total_amount) FROM orders
GROUP BY customer_id ORDER BY 2 DESC;
COMMIT;
```

Look for `external merge  Disk:`, `Batches:` and temp blocks.

---
layout: section
---

# 10. Checkpoint, WAL, autovacuum

---

# Checkpoint

| Parameter | Effect |
|---|---|
| `checkpoint_timeout` | Maximum time between checkpoints |
| `checkpoint_completion_target` | Spreads the writes |
| `max_wal_size` | WAL volume trigger; soft limit |
| `min_wal_size` | WAL kept for reuse |

```sql
SELECT * FROM pg_stat_checkpointer;   -- PostgreSQL 17+
SELECT * FROM pg_stat_bgwriter;       -- 16 and earlier
```

Measure WAL volume and checkpoint frequency; change one setting.

---

# WAL

```sql
SHOW wal_buffers;        SHOW wal_compression;
SHOW synchronous_commit; SHOW full_page_writes;  SHOW fsync;
SELECT * FROM pg_stat_wal;
```

- Commit latency: flush time, storage, sync standby
- `wal_compression` trades CPU for smaller full-page images
- Never disable `fsync` or `full_page_writes` to tune

---

# Autovacuum

```sql
ALTER TABLE public.orders SET (
  autovacuum_vacuum_scale_factor  = 0.02,
  autovacuum_analyze_scale_factor = 0.01
);
```

- Trigger = threshold + scale factor × rows
- Large busy tables often need per-table values
- Workers share one cost budget: more workers alone may not help
- Watch transaction ID age; never disable autovacuum

---
layout: section
---

# 11. Slow queries and rewrites

---
zoom: 0.9
---

# Logging

```ini
log_min_duration_statement = '1000ms'
log_line_prefix = '%m [%p] %u@%d %a '
log_checkpoints = on
log_lock_waits = on

shared_preload_libraries = 'pg_stat_statements,auto_explain'
auto_explain.log_min_duration = '1000ms'
auto_explain.log_analyze = on
auto_explain.log_buffers = on
```

`log_analyze` instruments **every** statement, not only slow ones: test the overhead or set `auto_explain.sample_rate`. Logs may contain sensitive values.

---

# Workflow

1. Find the query
2. Capture parameters
3. Explain safely
4. Compare estimated and actual rows
5. Check buffers and temporary I/O
6. Check indexes and statistics
7. Check locks and waits
8. Make a targeted change
9. Benchmark and validate
10. Monitor after release

---

# Sargable predicates

```sql
-- cannot use a plain index on created_at
WHERE date_trunc('day', created_at) = DATE '2026-12-20'

-- can
WHERE created_at >= TIMESTAMP '2026-12-20'
  AND created_at <  TIMESTAMP '2026-12-21'
```

- Match parameter types to column types
- For `timestamptz`, define which time zone's day you mean

---

# Keyset pagination

```sql
CREATE INDEX idx_orders_keyset ON orders (created_at DESC, order_id DESC);

SELECT order_id, created_at, total_amount FROM orders
WHERE (created_at, order_id) < (TIMESTAMP '2026-12-20 12:00', 500000)
ORDER BY created_at DESC, order_id DESC
LIMIT 50;
```

Large `OFFSET` reads and discards rows. Keyset does not, but cannot jump to page N.

---

# Rewrites

- Select only needed columns
- Modern PostgreSQL inlines many CTEs; `MATERIALIZED` changes that
- `EXISTS`, `IN` and joins: write the meaning, compare plans
- No built-in hints: fix statistics, indexes and query first
- Verify the result set is unchanged

---
layout: section
---

# 12. Benchmarking and labs

---

# pgbench

```bash
createdb bench                      # dedicated database
pgbench -i -s 10 bench              # drops and recreates pgbench_* tables
pgbench -c 20 -j 4 -T 120 -P 10 bench
```

- Also: `fio`, `iostat`, `vmstat`, `pidstat`, Prometheus
- Never run destructive storage tests on a data volume

---

# Custom script

```bash
cat > lookup.sql <<'SQL'
\set customer_id random(1, 100000)
SELECT customer_id, status FROM customers
WHERE customer_id = :customer_id;
SQL
pgbench -n -f lookup.sql -c 20 -j 4 -T 60 -r appdb
```

`-n` skips vacuuming the standard pgbench tables.

---

# Fair comparison

<div class="grid grid-cols-2 gap-8">
<div>

## Keep fixed

- Data and workload
- Concurrency and duration
- Cache warm-up
- One variable

</div>
<div>

## Record

- TPS, latency, failures
- CPU, memory, I/O
- WAL, checkpoints, temp files

</div>
</div>

Run several trials. Percentiles need `pgbench -l` logs.

---
zoom: 0.9
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Baseline | 9 | Bloat |
| 2 | pg_stat_statements | 10 | shared_buffers |
| 3 | Read EXPLAIN | 11 | work_mem |
| 4 | Seq vs index | 12 | Checkpoint and WAL |
| 5 | Joins | 13 | Autovacuum |
| 6 | Composite index | 14 | Slow query |
| 7 | GIN, GiST, BRIN | 15 | pgbench |
| 8 | Partial, expression | 16 | Production review |

---

# Checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Top SQL reviewed
- Plans and estimates checked
- Indexes match queries
- Memory sized with concurrency
- Temporary files watched

</div>
<div>

- Checkpoints and WAL reviewed
- Autovacuum and XID age
- Baseline recorded
- One change at a time
- Rollback plan and follow-up

</div>
</div>

---
layout: center
class: text-center
---

# Next: Module 11

## Vacuum and Autovacuum Management

[PostgreSQL documentation](https://www.postgresql.org/docs/)
