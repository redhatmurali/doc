---
theme: default
title: PostgreSQL Architecture and Internals
info: Module 04 - processes, memory, storage and visibility
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Architecture and Internals

Module 04 · Processes, memory, storage and visibility

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Understand how PostgreSQL works inside, and **why** it behaves the way it does.

- Processes and shared memory
- Database files, heap pages, tuples and TOAST
- Visibility and free-space metadata
- Safe inspection of a live server

Lab: a disposable Linux VM with `psql` and shell access. Internals vary by major release, and relation files must **never** be modified directly.

---

# Learning outcomes

<div class="grid grid-cols-2 gap-8">
<div>

- Explain the process model
- Identify background processes
- Distinguish the memory settings
- Trace SQL through memory, heap and WAL

</div>
<div>

- Map clusters, schemas, tablespaces and files
- Explain heap, tuples, MVCC and TOAST
- Explain FSM and visibility map
- Relate internals to real DBA problems

</div>
</div>

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Processes
2. Background processes
3. WAL and checkpoints
4. Vacuum and statistics
5. Memory

</div>
<div>

6. Storage and database structure
7. Heap, TOAST, pages, tuples
8. FSM and visibility map
9. Life of an UPDATE
10. Troubleshooting and labs

</div>
</div>

---
layout: section
---

# 1. Processes

---

# Process architecture

```mermaid {scale: 0.75}
flowchart LR
  A[Clients] -->|TCP or socket| P[Postmaster]
  P --> B[Client backends]
  P --> W[Background processes]
  P --> V[Autovacuum]
  B --> M[Shared memory]
  W --> M
  V --> M
  M --> F[Heap, indexes, WAL]
```

- Separate processes isolate sessions and run activities concurrently
- They coordinate through shared memory, locks, OS facilities and files
- The diagram is conceptual; roles vary by release

---

# See the processes

```bash
ps -ef | grep '[p]ostgres'
pgrep -a postgres
```

```sql
SELECT pid, backend_type, usename, datname, application_name,
       client_addr, state, wait_event_type, wait_event
FROM pg_stat_activity
ORDER BY backend_type, pid;
```

PostgreSQL 18 can also show `io worker` processes for asynchronous I/O.

---

# Postmaster

<div class="grid grid-cols-2 gap-8">
<div>

## Responsibilities

- Initialize shared memory
- Start auxiliary processes
- Listen for connections
- Start backends
- Monitor children
- Coordinate shutdown and recovery

</div>
<div>

## Startup sequence

1. Read configuration
2. Validate data directory
3. Set up shared memory
4. Start auxiliary processes
5. Crash recovery if needed
6. Accept connections

</div>
</div>

---

# Identify the right postmaster

```sql
SELECT pg_postmaster_start_time();
```

```bash
systemctl status <postgresql-unit>
pg_lsclusters                      # Debian/Ubuntu
sudo -u postgres head -1 <data-directory>/postmaster.pid   # postmaster PID
```

- `pgrep -x postgres` lists **all** server processes, from every instance
- **Never** delete `postmaster.pid` to force a start
- Let systemd or the cluster tooling manage the lifecycle

---
zoom: 0.9
---

# Backend processes

One dedicated backend per client connection.

```mermaid {scale: 0.65}
flowchart LR
  A[Connect] --> B[Authenticate] --> C[Backend starts] --> D[Run commands] --> E[Wait] --> F[Disconnect and exit]
```

| State | Meaning |
|---|---|
| `active` | Executing a query |
| `idle` | Waiting for a command |
| `idle in transaction` | Open transaction, nothing running |
| `idle in transaction (aborted)` | Failed, awaiting rollback |

Long idle transactions can block vacuum and cause bloat.

---

# Capacity and connection pooling

- Each backend costs process and private memory
- Raising `max_connections` does not automatically add throughput
- Poolers such as **PgBouncer** reduce the number of backends

| Pooling mode | Server connection held for |
|---|---|
| Session | The whole client session |
| Transaction | One transaction |
| Statement | One statement |

Under transaction pooling, check temporary tables, prepared statements and session settings.

---
layout: section
---

# 2. Background processes

---

# Background writer

Writes dirty shared buffers so backends more often find a reusable clean one. It does **not** replace the checkpointer.

```sql
SHOW bgwriter_delay;
SHOW bgwriter_lru_maxpages;
SHOW bgwriter_lru_multiplier;

SELECT * FROM pg_stat_bgwriter;
SELECT * FROM pg_stat_checkpointer;  -- PostgreSQL 17+
```

Compare deltas over time, alongside workload and storage latency. One counter is not proof of misconfiguration.

---

# WAL writer

Periodically writes WAL buffers to WAL files. Backends also write and flush WAL, especially at commit.

```sql
SHOW wal_level;
SHOW wal_writer_delay;
SHOW wal_writer_flush_after;
SHOW synchronous_commit;
```

- WAL lives in `PGDATA/pg_wal/`
- **Never** delete WAL files by hand
- Never disable `fsync` in production for speed

---

# Autovacuum

- The **launcher** starts **workers** for tables that need vacuum or analyze
- Removes dead row versions so space can be reused
- Updates visibility and free-space metadata
- Protects against transaction ID wraparound

```sql
SHOW autovacuum_max_workers;
SHOW autovacuum_vacuum_threshold;
SHOW autovacuum_vacuum_scale_factor;
SHOW autovacuum_freeze_max_age;
```

Do not disable it globally. Tune per workload and table.

---
layout: section
---

# 3. WAL and checkpoints

---

# Write-ahead logging

Changes are logged **before** the data pages must reach their files.

```mermaid {scale: 0.65}
flowchart LR
  A[Modify row] --> B[Change shared buffer] --> C[WAL buffers] --> D[Flush to pg_wal] --> E[Commit acknowledged]
  E -.-> F[Data page written later]
```

Commit behavior depends on `synchronous_commit`, `fsync`, storage guarantees and synchronous replication.

---

# Checkpoints

A known point in WAL up to which dirty pages have been written, so crash recovery can start there.

<div class="grid grid-cols-2 gap-8">
<div>

## Triggers

- Time: `checkpoint_timeout`
- WAL volume: `max_wal_size`
- `CHECKPOINT` command
- Shutdown

</div>
<div>

## Trade-off

- Too frequent: write bursts
- Too rare: longer recovery

</div>
</div>

A checkpoint does **not** mean all transactions committed or that WAL is no longer needed.

---

# Monitoring checkpoints

```sql
SHOW checkpoint_timeout;
SHOW max_wal_size;
SHOW checkpoint_completion_target;

SELECT * FROM pg_stat_checkpointer;  -- 17+
SELECT * FROM pg_stat_bgwriter;      -- earlier releases
```

- Track frequency, duration and WAL generation
- Size `max_wal_size` to workload and disk
- Manual `CHECKPOINT` is not a tuning tool

---
layout: section
---

# 4. Vacuum and statistics

---

# Table vacuum statistics

```sql
SELECT schemaname, relname, n_live_tup, n_dead_tup,
       last_vacuum, last_autovacuum,
       last_analyze, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC;

SELECT pid, datname, state, query
FROM pg_stat_activity
WHERE backend_type = 'autovacuum worker';
```

These are **estimates** that can lag or be reset.

---

# Long transactions block vacuum

```sql
SELECT pid, usename, datname,
       now() - xact_start AS transaction_age,
       state, left(query, 200) AS query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start;
```

When dead tuples or WAL retention grow, check idle-in-transaction sessions **and replication slots**.

---

# Planner statistics

```sql
ANALYZE public.orders;

SELECT attname, null_frac, n_distinct,
       most_common_vals, histogram_bounds
FROM pg_stats
WHERE schemaname = 'public' AND tablename = 'orders';

-- Correlated columns
CREATE STATISTICS orders_region_status_stats
  (dependencies, ndistinct, mcv)
  ON region_id, status FROM public.orders;
ANALYZE public.orders;
```

Validate any improvement with `EXPLAIN`.

---

# Operational statistics

<div class="grid grid-cols-2 gap-8">
<div>

- `pg_stat_activity`
- `pg_stat_database`
- `pg_stat_user_tables`
- `pg_stat_user_indexes`
- `pg_stat_io` (16+)

</div>
<div>

- `pg_stat_wal`
- `pg_stat_replication`
- `pg_stat_archiver`
- `pg_stat_bgwriter`
- `pg_stat_checkpointer` (17+)

</div>
</div>

- Modern releases have **no** `stats collector` process: statistics live in shared memory (15+)
- Monitoring data is not an exact audit log
- Record a baseline before resetting counters

---
layout: section
---

# 5. Memory

---

# Memory areas

```text
Linux host memory
├── PostgreSQL shared memory
│   ├── Shared buffers
│   ├── WAL buffers
│   └── Lock and transaction structures
├── Backend-local memory
│   ├── Executor, sort and hash memory
│   └── Catalog caches and session state
├── Background worker memory
├── Other services
└── Linux kernel and page cache
```

---

# The settings that matter

| Setting | Scope | Used for |
|---|---|---|
| `shared_buffers` | Shared, whole server | Cache of table and index pages |
| `wal_buffers` | Shared, whole server | WAL not yet written |
| `work_mem` | Per operation | Sorts and hashes |
| `maintenance_work_mem` | Per maintenance operation | VACUUM, CREATE INDEX |
| `autovacuum_work_mem` | Per autovacuum worker | Overrides the above if set |
| `temp_buffers` | Per session | Temporary tables |

---

# Shared buffers and the page cache

```mermaid {scale: 0.7}
flowchart LR
  A[Page requested] --> B{In shared buffers?}
  B -->|Hit| D[Read or modify]
  B -->|Miss| C[Read via OS] --> D
  D --> E[May become dirty] --> F[Written later]
```

- The Linux page cache is a second layer: a miss may not touch disk
- Changing `shared_buffers` requires a restart
- Size from RAM, workload and other services

---

# Inspect buffer activity

```sql
SELECT datname, blks_hit, blks_read,
  round(100.0 * blks_hit / NULLIF(blks_hit + blks_read, 0), 2) AS hit_pct
FROM pg_stat_database ORDER BY datname;

CREATE EXTENSION IF NOT EXISTS pg_buffercache;

SELECT c.relname, count(*) AS cached_buffers
FROM pg_buffercache b
JOIN pg_class c ON b.relfilenode = pg_relation_filenode(c.oid)
WHERE b.reldatabase = (SELECT oid FROM pg_database
                       WHERE datname = current_database())
GROUP BY c.relname ORDER BY 2 DESC LIMIT 20;
```

Simplified query; `blks_read` is not the same as physical disk reads.

---

# work_mem

A budget **per operation**, not per session or server.

```text
memory pressure ≈ active sessions × operations per query × work_mem
```

```sql
SET work_mem = '64MB';

EXPLAIN (ANALYZE, BUFFERS)
SELECT customer_id, sum(amount)
FROM public.orders
GROUP BY customer_id
ORDER BY sum(amount) DESC;
```

- Spills go to temporary files; `log_temp_files = 0` logs them all
- Parallel workers multiply usage
- `EXPLAIN ANALYZE` really executes the statement

---

# Maintenance memory and WAL buffers

<div class="grid grid-cols-2 gap-8">
<div>

## maintenance_work_mem

```sql
SHOW maintenance_work_mem;
SHOW autovacuum_work_mem;
VACUUM (VERBOSE, ANALYZE)
  public.orders;
```

Concurrent maintenance multiplies usage.

</div>
<div>

## wal_buffers

```sql
SHOW wal_buffers;
SELECT * FROM pg_stat_wal;
```

Usually auto-sized. Do not change without evidence.

</div>
</div>

---

# Memory troubleshooting

```bash
free -h
vmstat 1 5
ps -o pid,ppid,rss,vsz,cmd -C postgres
cat /proc/<pid>/status
```

- Watch for OOM kills, swapping, temp-file spills and terminated backends
- RSS includes shared pages: **do not sum** it across processes
- Correlate settings, workload, OS memory and logs

---
layout: section
---

# 6. Storage and database structure

---

# Cluster, database, schema

```text
Cluster / PGDATA
├── Database: appdb
│   ├── Schema: public  (tables, indexes)
│   └── Schema: sales   (tables, views, functions)
├── Database: reporting
└── Shared objects: roles, tablespaces
```

- A connection uses **one** database at a time
- `search_path` is security-sensitive if untrusted roles can write to a schema
- A database cluster is not an HA cluster

---

# System catalogs

- `pg_database`, `pg_class`, `pg_namespace`
- `pg_attribute`, `pg_type`, `pg_index`
- `pg_tablespace`, `pg_roles`

```sql
SELECT c.oid, n.nspname, c.relname, c.relkind, c.relpersistence
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname NOT IN ('pg_catalog', 'information_schema');
```

Query catalogs; never modify them directly. OIDs are not application identifiers.

---

# Tablespaces

```sql
SELECT spcname, pg_tablespace_location(oid) FROM pg_tablespace;

CREATE TABLESPACE fastspace
  LOCATION '/data/pg-tablespaces/fastspace';

CREATE SCHEMA IF NOT EXISTS sales;
CREATE TABLE sales.orders_archive (
  order_id bigint, created_at timestamptz
) TABLESPACE fastspace;
```

- Directory must be empty and owned by the PostgreSQL OS user
- Not automatically faster or highly available
- A lost mount makes its objects inaccessible; include it in backups

---
zoom: 0.95
---

# Relation files and forks

| Fork | Purpose |
|---|---|
| Main | Table or index pages |
| FSM | Free space map |
| VM | Visibility map (heap) |
| Init | Resets unlogged relations |

```sql
SELECT pg_relation_filepath('public.orders'::regclass);
```

- Large relations split into segments, 1 GB by default
- WAL is **not** a substitute for a backup

---

# Measure sizes

```sql
SELECT relname,
  pg_size_pretty(pg_relation_size(oid))       AS main_fork,
  pg_size_pretty(pg_indexes_size(oid))        AS indexes,
  pg_size_pretty(pg_total_relation_size(oid)) AS total
FROM pg_class
WHERE relkind IN ('r', 'm')
  AND relnamespace = 'public'::regnamespace
ORDER BY pg_total_relation_size(oid) DESC;
```

`total` includes indexes, TOAST, FSM and VM.

---
layout: section
---

# 7. Heap, TOAST, pages and tuples

---

# Heap and indexes

An ordinary table is a **heap**: rows are in no guaranteed order.

```mermaid {scale: 0.7}
flowchart LR
  A[Index lookup] --> B["TID: (block, item)"] --> C[Heap page] --> D{Visible to snapshot?}
  D -->|Yes| E[Return row]
  D -->|No| F[Skip]
```

An index entry alone does not prove a row is visible.

---

# MVCC: what an UPDATE leaves behind

```text
UPDATE row
├── Old tuple version stays for now
├── New tuple version is inserted
├── Index entries updated as needed
└── VACUUM cleans the old version later
```

- **HOT updates** skip new index entries when no indexed column changes and the page has room
- Bloat grows with heavy churn, long transactions, lagging vacuum and poor `fillfactor`

---

# TOAST

*The Oversized-Attribute Storage Technique*: compresses large values and/or stores them in a side table.

| Strategy | `attstorage` | Compress | Out of line |
|---|---|---|---|
| `PLAIN` | `p` | No | No |
| `EXTENDED` | `x` | Yes | Yes |
| `EXTERNAL` | `e` | No | Yes |
| `MAIN` | `m` | Yes | Last resort |

Applies to large `text`, `bytea`, `jsonb` and other variable-length values.

---

# Inspect TOAST

```sql
SELECT reltoastrelid::regclass FROM pg_class
WHERE oid = 'public.documents'::regclass;

SELECT attname, attstorage FROM pg_attribute
WHERE attrelid = 'public.documents'::regclass
  AND attnum > 0 AND NOT attisdropped;

ALTER TABLE public.documents
  ALTER COLUMN body SET STORAGE EXTENDED;
```

- A storage change affects new values; existing ones are not rewritten
- Large values add I/O, CPU and backup volume

---

# Page layout

```text
+--------------------------------------+
| Page header                          |
+--------------------------------------+
| Item identifiers (line pointers) ->  |
+--------------------------------------+
|             Free space               |
+--------------------------------------+
| <- Tuple data: C, B, A               |
+--------------------------------------+
| Special space (used by indexes)      |
+--------------------------------------+
```

Pages are usually **8 KB**: check with `SHOW block_size;`

---
zoom: 0.9
---

# Page header and ctid

| Field | Meaning |
|---|---|
| `pd_lsn` | WAL position of the last change |
| `pd_checksum` | Page checksum, if enabled |
| `pd_lower` / `pd_upper` | Free space boundaries |
| `pd_special` | Start of special space |
| `pd_prune_xid` | Pruning hint |

```sql
SELECT ctid, order_id FROM public.orders LIMIT 20;
```

`ctid` changes on UPDATE and table rewrites. It is **not** a key.

---

# pageinspect (lab use)

```sql
CREATE EXTENSION IF NOT EXISTS pageinspect;

SELECT * FROM page_header(get_raw_page('public.orders', 0));

SELECT lp, lp_off, lp_flags, lp_len, t_xmin, t_xmax, t_ctid
FROM heap_page_items(get_raw_page('public.orders', 0));
```

Read-only, but easy to misread. Needs elevated privileges.

---

# Tuple header and MVCC demo

- `xmin`: inserting transaction · `xmax`: deleting or locking transaction
- `t_infomask`, `t_infomask2`: state flags · `t_hoff`: start of user data

```sql
CREATE TABLE inventory (
  item_id integer PRIMARY KEY, quantity integer NOT NULL);
INSERT INTO inventory VALUES (1, 10);

SELECT ctid, xmin, xmax, * FROM inventory;
UPDATE inventory SET quantity = 12 WHERE item_id = 1;
SELECT ctid, xmin, xmax, * FROM inventory;   -- new version
```

Alignment, column order and null bitmaps affect row size.

---
layout: section
---

# 8. FSM and visibility map

---

# Free space map

Tracks approximate free space per page, so inserts need not scan the table.

```sql
CREATE EXTENSION IF NOT EXISTS pg_freespacemap;

SELECT count(*) AS pages,
       sum(avail) AS estimated_free_bytes,
       round(avg(avail), 2) AS average_free_bytes
FROM pg_freespace('public.orders'::regclass);
```

- Stored in the `_fsm` fork; never edit it
- Free space is reusable, **not** automatically waste

---

# Visibility map

| Bit | Meaning | Benefit |
|---|---|---|
| All-visible | Every tuple visible to all transactions | Index-only scans skip the heap |
| All-frozen | Every tuple is frozen | Freezing vacuum skips the page |

- VACUUM sets the bits; changing a page clears them
- It is an optimization: MVCC rules still apply

---

# Inspect the visibility map

```sql
CREATE EXTENSION IF NOT EXISTS pg_visibility;

SELECT * FROM pg_visibility_map('public.orders'::regclass);
SELECT * FROM pg_visibility_map_summary('public.orders'::regclass);

EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id FROM public.orders
WHERE order_id BETWEEN 1000 AND 2000;
```

Look for `Index Only Scan` and `Heap Fetches`. Many fetches often mean the map is out of date.

---
layout: section
---

# 9. Life of an UPDATE

---

# From client to commit

```sql
UPDATE public.inventory SET quantity = quantity - 1
WHERE item_id = 100;
```

```mermaid {scale: 0.65}
flowchart LR
  A[Backend receives SQL] --> B[Parse and plan] --> C[Find row] --> D[Lock] --> E[Load page]
```

```mermaid {scale: 0.65}
flowchart LR
  F[Check visibility] --> G[New tuple version] --> H[WAL records] --> I[Flush WAL at commit] --> J[Reply to client]
```

- Dirty pages are written later by the background writer, checkpointer or backends
- VACUUM removes the old version when no snapshot needs it

---
layout: section
---

# 10. Troubleshooting and labs

---

# Common problems

| Symptom | Investigate |
|---|---|
| Too many backends | Sessions by state, pooling, `max_connections` |
| Temp-file activity | Plan, concurrency, statistics, then `work_mem` |
| Checkpoint I/O bursts | Checkpoint stats, `max_wal_size`, storage latency |
| Dead tuples, table growth | Autovacuum logs, old transactions, slots |
| Many heap fetches | Visibility map, updates, vacuum progress |
| Storage growth | Heap, indexes, TOAST, WAL, slots, temp files, logs |

---

# Inspection queries

```sql
SELECT version(), pg_postmaster_start_time();

SELECT state, count(*) FROM pg_stat_activity
GROUP BY state ORDER BY 2 DESC;

SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database ORDER BY pg_database_size(datname) DESC;

SELECT relid::regclass,
       pg_size_pretty(pg_total_relation_size(relid))
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 20;
```

---
zoom: 0.92
---

# Hands-on labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Process tree | 8 | Database and relation storage |
| 2 | Backend lifecycle | 9 | TOAST |
| 3 | Writer and checkpoint stats | 10 | Heap pages |
| 4 | Autovacuum | 11 | Free space map |
| 5 | Shared buffers | 12 | Visibility map |
| 6 | `work_mem` and temp files | 13 | MVCC tuple versions |
| 7 | Maintenance memory | 14 | End-to-end UPDATE trace |

Use a dedicated schema and remove only objects you created.

---
zoom: 0.9
---

# Quick reference

| Component | Inspect with |
|---|---|
| Postmaster | `pg_postmaster_start_time()` |
| Backends, autovacuum | `pg_stat_activity` |
| Writer, checkpointer | `pg_stat_bgwriter`, `pg_stat_checkpointer` |
| WAL | `pg_stat_wal` |
| Heap, TOAST | `pg_total_relation_size()` |
| Pages | `pageinspect` |
| FSM | `pg_freespace()` |
| Visibility map | `pg_visibility_map_summary()` |

---

# What you must master

<div class="grid grid-cols-2 gap-8">
<div>

- Process-per-connection model
- Checkpoint and WAL relationship
- MVCC and why vacuum exists
- Shared vs backend-local memory

</div>
<div>

- Cluster, schema, tablespace
- Pages, tuples, `ctid`, TOAST
- FSM and visibility map
- What an UPDATE does

</div>
</div>

Can you explain **connect → read → update → commit**?

Suggested effort: **15–20 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 05

## SQL Fundamentals for DBAs

[PostgreSQL documentation](https://www.postgresql.org/docs/)
