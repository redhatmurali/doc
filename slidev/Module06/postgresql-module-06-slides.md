---
theme: default
title: PostgreSQL Storage and Tablespace Management
info: Module 06 - files, tablespaces, monitoring, bloat and capacity
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Storage and Tablespace Management

Module 06 · Files, tablespaces, monitoring, bloat and capacity

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Connect PostgreSQL's logical objects to their physical files, then inspect, monitor, troubleshoot and plan storage.

Lab: a disposable instance with a filesystem dedicated to tablespaces.

**Never** rename, move, truncate or delete relation files by hand while PostgreSQL is running.

---

# Eight operational rules

1. No `mv`, `rm`, `cp` or `truncate` on live relation files
2. A relation is often more than one file
3. Monitor **every** tablespace filesystem
4. Rewrites need extra disk space and generate WAL
5. `VACUUM` makes space reusable, usually not returned to the OS
6. `VACUUM FULL` needs an exclusive lock and extra space
7. A tablespace is not backup or high availability
8. Change storage only with supported tools

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. PGDATA
2. Relation and segment files
3. Tablespaces
4. Moving tables and indexes
5. Monitoring

</div>
<div>

6. Bloat
7. Disk space pressure
8. Large objects
9. Capacity planning
10. Runbooks, labs, checklist

</div>
</div>

---
layout: section
---

# 1. PGDATA

---
zoom: 0.9
---

# Data directory layout

| Path | Holds |
|---|---|
| `base/` | Per-database relation files (default tablespace) |
| `global/` | Cluster-wide catalogs |
| `pg_wal/` | Write-ahead log |
| `pg_tblspc/` | Links to user tablespaces |
| `pg_xact/`, `pg_multixact/`, `pg_subtrans/` | Transaction state |
| `pg_replslot/`, `pg_logical/` | Replication and logical decoding |
| `PG_VERSION` | Cluster major version |
| `postgresql.auto.conf` | Settings from `ALTER SYSTEM` |

---

# Find and inspect it

```sql
SHOW data_directory;
SHOW config_file;
SHOW hba_file;
SHOW server_version_num;
```

```bash
sudo du -x -h --max-depth=1 /var/lib/postgresql/<version>/main
df -hT
df -i
```

- The path varies by distribution; config files may live outside PGDATA
- `du -x` stays on one filesystem: inspect tablespaces separately
- Protect with ownership, monitoring and tested backups

---
layout: section
---

# 2. Relation and segment files

---

# From table name to file

```sql
SELECT pg_relation_filenode('sales.orders'::regclass),
       pg_relation_filepath('sales.orders'::regclass);
```

| Location | Path |
|---|---|
| Default tablespace | `base/<db_oid>/<filenode>` |
| Shared catalogs | `global/<filenode>` |
| User tablespace | `pg_tblspc/<spc_oid>/PG_.../<db_oid>/<filenode>` |

- The filenode changes on `TRUNCATE`, `VACUUM FULL`, `CLUSTER` and some `ALTER TABLE`
- `reltablespace = 0` means the database default

---
zoom: 0.85
---

# Relation kinds and forks

<div class="grid grid-cols-2 gap-8">
<div>

| `relkind` | Object |
|---|---|
| `r` | Table |
| `i` | Index |
| `S` | Sequence |
| `t` | TOAST table |
| `m` | Materialized view |
| `p` | Partitioned table |
| `v` | View (no storage) |

</div>
<div>

| Fork | Purpose |
|---|---|
| main | Data |
| `_fsm` | Free space map |
| `_vm` | Visibility map |
| `_init` | Unlogged relations |

</div>
</div>

---

# Size by fork

```sql
SELECT
 pg_size_pretty(pg_relation_size('sales.orders','main')) AS main,
 pg_size_pretty(pg_relation_size('sales.orders','fsm'))  AS fsm,
 pg_size_pretty(pg_relation_size('sales.orders','vm'))   AS vm,
 pg_size_pretty(pg_total_relation_size('sales.orders'))  AS total;
```

- `pg_relation_size` defaults to the **main** fork: no indexes, no TOAST
- `pg_total_relation_size` includes indexes and TOAST

---

# Segment files

```text
12345      12345.1      12345.2      12345.3
```

- A large fork is split into segments, **1 GB** on standard builds
- A **segment** is a piece of one file
- A **partition** is a separate relation, which can have its own segments
- Inspect read-only, and map names through the catalogs

```bash
ls -lh /path/to/relation/directory
```

---
layout: section
---

# 3. Tablespaces

---

# Architecture

```mermaid {scale: 0.8}
flowchart LR
  A[Table or index] --> B[Tablespace name] --> C["pg_tblspc/ link"] --> D[Directory on a filesystem]
```

- Cluster-wide; built-ins are `pg_default` and `pg_global`
- Use for faster indexes, larger archive volumes or separate reporting data
- Placement alone does **not** guarantee better performance: measure
- Never edit the links

---

# Plan and prepare

<div class="grid grid-cols-2 gap-8">
<div>

## Confirm first

- Mount point and device
- Capacity and growth
- OS ownership
- Alerts
- Backup design
- Mount order at boot

</div>
<div>

## Prepare

```bash
sudo mkdir -p /pgdata_ts/fast
sudo chown postgres:postgres \
  /pgdata_ts/fast
sudo chmod 700 /pgdata_ts/fast
findmnt /pgdata_ts
df -hT /pgdata_ts
```

The directory must be **empty**. Never use temporary storage.

</div>
</div>

---

# Create and use

```sql
CREATE TABLESPACE fast_ts OWNER postgres
  LOCATION '/pgdata_ts/fast';

CREATE DATABASE analytics
  OWNER analytics_owner TABLESPACE fast_ts;

CREATE TABLE sales.orders_archive (
  order_id bigint, created_at timestamptz, status text
) TABLESPACE fast_ts;

CREATE INDEX orders_archive_created_idx
  ON sales.orders_archive (created_at) TABLESPACE fast_ts;
```

Requires superuser.

---

# Defaults affect new objects only

```sql
SET default_tablespace = 'fast_ts';
SHOW default_tablespace;

ALTER ROLE app_migrator SET default_tablespace = 'fast_ts';
ALTER DATABASE analytics SET default_tablespace = 'fast_ts';
```

Role and database settings apply to new sessions. Nothing existing moves.

---

# Inspect placement

```sql
SELECT spcname, pg_get_userbyid(spcowner) AS owner,
       pg_tablespace_location(oid) AS location
FROM pg_tablespace ORDER BY spcname;

SELECT d.datname, t.spcname AS default_tablespace
FROM pg_database d
JOIN pg_tablespace t ON t.oid = d.dattablespace;

SELECT c.oid::regclass, t.spcname
FROM pg_class c
LEFT JOIN pg_tablespace t ON t.oid = c.reltablespace
WHERE c.relnamespace = 'sales'::regnamespace;  -- NULL = default
```

---

# Drop a tablespace

```sql
-- Which databases still use it?
SELECT d.datname
FROM pg_tablespace t,
     LATERAL pg_tablespace_databases(t.oid) AS u(dbid)
JOIN pg_database d ON d.oid = u.dbid
WHERE t.spcname = 'fast_ts';

-- In each of those databases, move or drop the objects
SELECT c.oid::regclass, c.relkind FROM pg_class c
WHERE c.reltablespace =
  (SELECT oid FROM pg_tablespace WHERE spcname = 'fast_ts');

DROP TABLESPACE fast_ts;
```

If it is a database's **default**, those objects show `reltablespace = 0`. Never delete the directory first.

---
layout: section
---

# 4. Moving tables and indexes

---

# Move tables

```sql
ALTER TABLE sales.orders_archive SET TABLESPACE archive_ts;

-- Partitioned tables: move each child
ALTER TABLE sales.orders_2024 SET TABLESPACE archive_ts;

-- A whole database (no active connections)
ALTER DATABASE analytics SET TABLESPACE archive_ts;
```

- Takes an **access-exclusive lock**: reads and writes wait
- Copies the data: I/O, WAL, replica lag
- Indexes do **not** move with the table

---

# Move and rebuild indexes

```sql
ALTER INDEX sales.orders_created_idx SET TABLESPACE fast_ts;

CREATE INDEX orders_status_idx
  ON sales.orders (status) TABLESPACE fast_ts;

-- Rebuild into a tablespace (PostgreSQL 14+)
REINDEX (TABLESPACE fast_ts) INDEX sales.orders_customer_idx;

-- With less blocking
REINDEX (TABLESPACE fast_ts) INDEX CONCURRENTLY
  sales.orders_customer_idx;
```

The option goes in parentheses **before** `INDEX`.

---

# Index inventory

```sql
SELECT i.indexrelid::regclass AS index_name,
       coalesce(t.spcname, 'database default') AS tablespace,
       pg_size_pretty(pg_relation_size(i.indexrelid)) AS size,
       i.indisvalid
FROM pg_index i
JOIN pg_class ic ON ic.oid = i.indexrelid
LEFT JOIN pg_tablespace t ON t.oid = ic.reltablespace
WHERE i.indrelid = 'sales.orders'::regclass
ORDER BY pg_relation_size(i.indexrelid) DESC;
```

There is no single command to move one table's indexes: script and test it.

---

# Before a large move

1. Measure table and index sizes
2. Check free space on **source and target**
3. Check WAL capacity and replication lag
4. Agree a maintenance window
5. Check backup and archive throughput
6. Test on representative data
7. Monitor, then verify the new path
8. Check query performance and replicas

---
layout: section
---

# 5. Monitoring

---

# What to watch

<div class="grid grid-cols-2 gap-8">
<div>

- Database, table and index sizes
- TOAST
- Tablespace filesystems
- Free space and inodes

</div>
<div>

- WAL and archive
- Temporary files
- Replication slots
- Backups and growth rate

</div>
</div>

No single SQL function shows all PostgreSQL disk usage.

---

# Database and table sizes

```sql
SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database ORDER BY pg_database_size(datname) DESC;

SELECT schemaname, relname,
  pg_size_pretty(pg_relation_size(relid))       AS heap,
  pg_size_pretty(pg_indexes_size(relid))        AS indexes,
  pg_size_pretty(pg_total_relation_size(relid)) AS total
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 25;
```

`total` already includes TOAST: do not add it again.

---
zoom: 0.95
---

# Usage by tablespace

```sql
SELECT t.spcname, count(*) AS relations,
  pg_size_pretty(sum(pg_relation_size(c.oid, 'main')
    + pg_relation_size(c.oid, 'fsm')
    + pg_relation_size(c.oid, 'vm'))) AS size
FROM pg_class c
JOIN pg_database d ON d.datname = current_database()
JOIN pg_tablespace t ON t.oid =
  coalesce(nullif(c.reltablespace, 0), d.dattablespace)
WHERE c.relkind IN ('r', 'i', 'm', 'S', 't')
  AND c.relnamespace NOT IN ('pg_catalog'::regnamespace,
                             'information_schema'::regnamespace)
GROUP BY t.spcname ORDER BY 2 DESC;
```

Run per database. Each relation is counted **once**. Use `df` for free space.

---

# WAL and replication slots

```sql
SELECT count(*), pg_size_pretty(sum(size)) FROM pg_ls_waldir();

SELECT slot_name, slot_type, active,
  pg_size_pretty(pg_wal_lsn_diff(
    pg_current_wal_lsn(), restart_lsn)) AS retained_wal
FROM pg_replication_slots;

SELECT * FROM pg_stat_archiver;
```

- `max_wal_size` is a soft target, **not** a quota
- Slots and failed archiving can grow `pg_wal` without limit by default
- Do not drop a slot without knowing its consumer

---

# Temporary files and filesystems

```sql
SELECT datname, temp_files, pg_size_pretty(temp_bytes), stats_reset
FROM pg_stat_database ORDER BY temp_bytes DESC;

SHOW log_temp_files;
```

```bash
df -hT; df -i; lsblk -f; findmnt
```

Counters are cumulative since reset. Watch PGDATA, tablespaces, WAL, archive, backups and logs.

---

# Alerting

- Free capacity below a critical level
- **Time to full** shorter than your response window
- Tablespace mount unavailable
- Archive failures or slot-retained WAL rising
- Growth above baseline
- Backup older than the recovery objective

Combine free bytes, percentage and growth rate. Verify exporter metric names before writing alerts.

---
layout: section
---

# 6. Bloat

---

# What is bloat?

Physical storage well beyond what live data and the workload need. Some free space is useful.

<div class="grid grid-cols-2 gap-8">
<div>

## Causes

- Heavy `UPDATE` / `DELETE`
- Long or idle transactions
- Old replication slots

</div>
<div>

## Also

- Autovacuum falling behind
- Poor `fillfactor`
- Large batches and index churn

</div>
</div>

---
zoom: 0.95
---

# Find the evidence

```sql
SELECT relname, n_live_tup, n_dead_tup,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;

SELECT * FROM pg_stat_progress_vacuum;

SELECT pid, state, now() - xact_start AS age, left(query, 100)
FROM pg_stat_activity
WHERE xact_start IS NOT NULL ORDER BY xact_start;

CREATE EXTENSION IF NOT EXISTS pgstattuple;
SELECT * FROM pgstattuple('sales.orders');        -- table
SELECT * FROM pgstatindex('sales.orders_customer_idx');  -- B-tree
```

Tuple counts are estimates. `pgstattuple` reads the whole table.

---

# Maintenance commands

| Command | Effect | Lock |
|---|---|---|
| `VACUUM` | Space becomes reusable | Allows reads and writes |
| `VACUUM (ANALYZE)` | Also refreshes statistics | Allows reads and writes |
| `VACUUM FULL` | Rewrites, returns space | Access exclusive |
| `CLUSTER` | Rewrites in index order | Access exclusive |
| `REINDEX` | Rebuilds indexes | Blocks writes |
| `REINDEX ... CONCURRENTLY` | Rebuild, more resources | Allows reads and writes |

Rewrites and rebuilds need extra disk space. `CLUSTER` order is not maintained.

---

# Fillfactor

```sql
ALTER TABLE sales.orders SET (fillfactor = 85);
ALTER INDEX sales.orders_customer_idx SET (fillfactor = 90);
```

- Leaves room in pages for future updates
- Existing pages change only after a rewrite or rebuild
- Lower values use more space: test with your workload

---

# Remediation guide

| Situation | First response | Possible action |
|---|---|---|
| Dead tuples rising | Check vacuum and horizons | Fix autovacuum, transactions |
| Reusable free space | Check growth pattern | Usually nothing |
| Severe heap bloat | Estimate rewrite | `VACUUM FULL` in a window |
| Index bloat | Validate | `REINDEX` |
| Update churn | Review workload | Tune `fillfactor` |
| Vacuum stuck | Old transactions, slots | Remove the blocker safely |

---
layout: section
---

# 7. Disk space pressure

---

# Filesystem nearly full

1. Find the mount: `df -hT`, then `df -i`
2. Identify its contents: PGDATA, WAL, tablespace, logs, backups
3. Check server logs and archiver
4. Check slots, temporary files, active queries
5. Check recent backup or maintenance jobs
6. Apply a controlled fix, or expand storage
7. Verify health and replication

**Do not** run `VACUUM FULL` without room for the copy.

---

# Never do this

- Delete files in `base/`, `global/` or `pg_wal/`
- Remove unknown files in `pg_tblspc/`
- Truncate relation files
- Copy live relation files to another cluster
- Delete replication slot state by hand
- Move a live tablespace directory with `mv`

Expand filesystems with the tools that match your stack (LVM, XFS, ext4, cloud volumes), after confirming backups.

---
layout: section
---

# 8. Large objects

---

# Large objects versus bytea

|  | Large object | `bytea` |
|---|---|---|
| Access | LO API, partial read and write | Ordinary SQL value |
| Stored in | `pg_largeobject` | The row, possibly TOASTed |
| Privileges | Own owner and ACL | Table and column |
| Lifecycle | You must delete it | Follows the row |

---

# Manage large objects

```sql
SELECT lo_create(0);                       -- returns an OID

SELECT oid, pg_get_userbyid(lomowner) AS owner, lomacl
FROM pg_largeobject_metadata ORDER BY oid;

SELECT loid, count(*) AS pages,
       pg_size_pretty(sum(octet_length(data))) AS bytes
FROM pg_largeobject GROUP BY loid ORDER BY 2 DESC;

SELECT lo_unlink(<oid>);                   -- after checking references
```

`pg_largeobject` is readable by superusers only by default.

---

# Orphans and backups

- Deleting a row does **not** delete the object its OID points to
- Compare application references with `pg_largeobject_metadata` before unlinking
- Never delete by age or guesswork
- `pg_dump` includes large objects in a full dump; check selective dumps
- Test restored content, references, ownership and driver access

---
layout: section
---

# 9. Capacity planning

---

# Inputs and growth estimate

```text
projected size = current size + average daily growth × days
```

```text
800 GB + (8 GB × 90 days) = 1520 GB
```

This baseline **excludes** WAL, backups, temporary space, bloat and headroom.

```sql
SELECT now(), datname, pg_database_size(datname) AS bytes
FROM pg_database WHERE NOT datistemplate;
```

Store snapshots and compare them over time.

---

# Plan each component

| Component | Driven by |
|---|---|
| Heap and indexes | Data growth, churn, rebuilds |
| TOAST and large objects | Uploads and retention |
| WAL | Write rate, archive, slots, outages |
| Temporary files | Sorts, hashes, concurrency |
| Logs | Verbosity and rotation |
| Backups | Strategy, retention, compression |
| Maintenance | Rewrite and reindex copies |

---

# Headroom and design

- Track free bytes, percentage, growth, **time to full** and expansion lead time
- 10% free means very different things on 100 GB and 100 TB

| Pattern | Trade-off |
|---|---|
| Single volume | Simple; shared failure and capacity |
| Separate WAL volume | Isolation; not automatically faster |
| Dedicated tablespace | Flexible; more to monitor and back up |
| Separate backup storage | Needed for resilience |

---

# Review cadence

| When | Review |
|---|---|
| Daily | Filesystem and WAL alerts |
| Weekly | Database and tablespace growth |
| Monthly | Trends, top relations, forecast |
| Quarterly | Architecture, retention, lead time |
| Before maintenance | Temporary space and WAL |
| Before migration | Target, staging and rollback space |

---
layout: section
---

# 10. Runbooks, labs and checklist

---

# Runbooks

| Problem | Steps |
|---|---|
| PGDATA full | Mount, inodes, largest directories, WAL, logs, slots |
| Tablespace full | Relations in **every** database, expand or move |
| WAL growing | Archiver, slots, replicas, write rate, backups |
| Table too large | Heap vs index, dead tuples, horizons |
| Index too large | Churn, duplicates, bloat; rebuild if justified |

Do not drop an index only because `idx_scan` is low over a short window.

---
zoom: 0.92
---

# Hands-on labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Explore PGDATA | 8 | Move and rebuild indexes |
| 2 | Relations to files | 9 | Monitoring report |
| 3 | Forks | 10 | Table bloat |
| 4 | Segments | 11 | Index bloat |
| 5 | Create a tablespace | 12 | Large objects |
| 6 | Place objects | 13 | WAL pressure |
| 7 | Move a table | 14 | Capacity plan |

Use a disposable cluster only.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

- PGDATA and config paths documented
- No manual file operations
- Tablespaces have owner and purpose
- Mounts verified at startup
- Backups and restore tested
- Capacity and inode alerts

</div>
<div>

- Autovacuum health watched
- Slots and long transactions reviewed
- Time to full estimated
- Maintenance headroom reserved
- Large object cleanup controlled
- Expansion lead time known

</div>
</div>

---

# What you must master

- Where is this table stored?
- Which filesystem is filling?
- Is the growth heap, index, TOAST, WAL or something else?
- Is the space reusable or released to the OS?
- What is the safe fix?

Suggested effort: **16–18 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 07

## SQL Fundamentals for DBAs

[PostgreSQL documentation](https://www.postgresql.org/docs/)
