---
theme: default
title: WAL and Checkpoint Management
info: Module 08 - WAL, checkpoints, retention and crash recovery
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# WAL and Checkpoint Management

Module 08 · WAL, checkpoints, retention and crash recovery

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

How PostgreSQL records changes in **WAL**, flushes it, manages segments, checkpoints, archives, and uses it for crash recovery and replication.

Goal: tune from evidence, not by copying values.

Lab: a disposable cluster. Views and defaults differ by major version.

---

# Safety rules

1. Never delete files from `pg_wal` by hand
2. Know your replicas, slots and archive before reducing retention
3. `max_wal_size` is **not** a disk cap
4. Do not turn off `fsync` or `full_page_writes` for speed
5. Do not tune from a single metric
6. Check parameter context before changing it
7. Monitor the archive destination separately
8. An idle replication slot can fill the disk
9. Checkpoint settings affect I/O, recovery time and WAL volume
10. Test under real workload, keep a rollback value

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. WAL fundamentals
2. Segments, LSNs and records
3. Buffers and generation
4. Archiving
5. Checkpoints

</div>
<div>

6. Checkpoint configuration
7. Retention and disk
8. Monitoring
9. Troubleshooting
10. Crash recovery, labs, checklist

</div>
</div>

---
layout: section
---

# 1. WAL fundamentals

---

# The write-ahead rule

**WAL describing a change must be flushed before the changed data page is written to permanent storage.**

- Commit does not need every changed page on disk
- Sequential log writes replace many random page writes
- After a crash, WAL redoes the changes

Used by: durability, crash recovery, physical replication, archiving, PITR, physical backups.

---

# The write path

```mermaid {scale: 0.85}
flowchart LR
  A[Change in shared buffers] --> B[WAL buffers] --> C[WAL files] --> D[Flush] --> E[COMMIT returns]
```

- Data pages are written later, by the background writer, checkpointer or backends
- Group commit lets several transactions share a flush

Simplified view.

---
zoom: 0.9
---

# Architecture

| Component | Role |
|---|---|
| Backends | Modify pages and generate WAL |
| WAL buffers | Shared memory staging |
| WAL writer, backends | Write and flush WAL |
| `pg_wal` | Segment files |
| Checkpointer | Runs checkpoints |
| Background writer | Writes dirty buffers |
| Archiver | Copies completed segments |
| Startup process | Replays WAL in recovery and on standbys |

---

# WAL is not a SQL log

- It records physical changes, not SQL text
- It is not an audit trail
- **Physical** replication ships WAL and replays it
- **Logical** decoding turns WAL into a change stream (needs `wal_level = logical` and a slot)

---

# Key terms

| Term | Meaning |
|---|---|
| LSN | Position in the WAL stream |
| Segment | File holding a range of WAL |
| Record | One encoded change or control entry |
| Flush | Make WAL durable |
| Checkpoint | Recovery starting point plus page flushing |
| Replay | Apply WAL records |
| Timeline | History branch after recovery or promotion |

---
layout: section
---

# 2. Segments, LSNs and records

---

# Segments

```sql
SHOW wal_segment_size;   -- 16MB by default
SELECT * FROM pg_ls_waldir() ORDER BY modification DESC;
```

- Size is fixed at `initdb` (can be changed offline with `pg_resetwal`)
- Name `00000001000000000000000A`: timeline and position, **not** a time
- Old segments are **recycled**: renamed for reuse
- Recycling is local; archive copies are managed separately

---

# LSN

```sql
SELECT pg_current_wal_lsn();                       -- e.g. 0/16B6C50
SELECT pg_walfile_name(pg_current_wal_lsn());

SELECT pg_size_pretty(
         pg_wal_lsn_diff('0/3000000', '0/1000000'));  -- 32 MB
```

- A byte position, not a clock time
- The difference of two LSNs is the WAL between them
- Distance from `0/0` is **not** the size of `pg_wal`

---

# WAL records

- Heap and index page changes
- Transaction commit and abort
- Database metadata and checkpoints

Each record carries a **resource manager**, operation, transaction ID, block references and a checksum.

Every data page stores the LSN of its last change, so recovery knows whether a record still needs applying.

---

# Inspect with pg_waldump

```sql
SELECT pg_current_wal_lsn();   -- note as start
-- run your test writes
SELECT pg_current_wal_lsn();   -- note as end
```

```bash
pg_waldump -p "$PGDATA/pg_wal" -s 0/1522210 -e 0/16A9E88 -n 20
pg_waldump -p "$PGDATA/pg_wal" -s 0/1522210 -e 0/16A9E88 --stats
```

- It needs a start position (`-s`) or a segment file name
- The LSNs are examples: use your own
- Prefer copied or archived WAL where practical

---
layout: section
---

# 3. Buffers and generation

---

# WAL buffers

```sql
SELECT name, setting, unit, context
FROM pg_settings
WHERE name IN ('wal_buffers','wal_writer_delay',
  'wal_writer_flush_after','synchronous_commit','wal_sync_method');
```

- `wal_buffers = -1` sizes it automatically
- Changing it needs a **restart**
- Tune only with evidence: `wal_buffers_full`, commit latency, concurrency
- Bigger is not automatically faster

---

# synchronous_commit

| Value | COMMIT waits for |
|---|---|
| `off` | Nothing: recent commits can be lost in a crash |
| `local` | Local flush |
| `remote_write` | Standby has written it to its OS |
| `on` | Local flush, and standby flush if synchronous |
| `remote_apply` | Standby has replayed it |

- Standby values matter only with `synchronous_standby_names` set
- `off` risks losing transactions, not corrupting data
- It can be set per session or transaction

---

# What generates WAL

<div class="grid grid-cols-2 gap-8">
<div>

- `INSERT`, `UPDATE`, `DELETE`
- Bulk loads
- Index builds
- DDL

</div>
<div>

- Vacuum and maintenance
- Full-page images
- Large transactions
- Application retry loops

</div>
</div>

Compare WAL with workload and checkpoint data before tuning.

---

# Measure the rate

```sql
SELECT now() AS sample_time, wal_records, wal_fpi,
       wal_bytes, wal_buffers_full, stats_reset
FROM pg_stat_wal;          -- PostgreSQL 14+, cumulative
```

```text
rate = (wal_bytes sample 2 - wal_bytes sample 1) / seconds
```

Example: 6 GB in 600 seconds is about **10 MB/s**.

Sample regularly; watch for a changed `stats_reset`.

---

# Full-page images

- A page write interrupted halfway is a **torn page**
- With `full_page_writes`, the first change to a page after a checkpoint logs the whole page
- More frequent checkpoints mean more full-page images
- Do not disable it casually

```sql
SHOW full_page_writes;
SHOW wal_compression;   -- pglz, lz4 or zstd (PostgreSQL 15+)
```

Compression shrinks full-page images and costs CPU.

---

# Bulk loads

- Prefer `COPY`
- Consider building indexes after the load
- Watch WAL volume and archive capacity
- Watch replica lag and slot retention
- Test recovery and replication impact

Do not buy speed by turning off durability.

---
layout: section
---

# 4. Archiving

---

# Configure

```ini
archive_mode = on      # restart required
archive_command = 'test ! -f /pgarchive/%f && cp %p /pgarchive/%f'
archive_timeout = 300  # seconds
```

- `%p` source path, `%f` file name
- `archive_library` is the alternative (PostgreSQL 15+); set only one (16+)
- The `cp` example is illustrative, not durable enough for production

---

# Command rules

- Return success **only** once the file is safely stored
- Never overwrite a different file of the same name
- Be safe to retry and survive network outages
- Secure credentials, log failures, alert on backlog
- Failure means retry, and WAL piles up in `pg_wal`

---

# archive_timeout

- Forces a segment switch when there has been activity
- Limits how old unarchived WAL can get
- Partly filled segments are full-size files: more archive volume
- It does **not** guarantee a recovery point: transfer can lag or fail

---

# Monitor the archiver

```sql
SELECT archived_count, last_archived_wal, last_archived_time,
       failed_count, last_failed_wal, last_failed_time, stats_reset
FROM pg_stat_archiver;
```

- Alert on rising failures and a stale success time
- Allow for quiet periods with no writes
- `.ready` files in `pg_wal/archive_status` are waiting segments

---
layout: section
---

# 5. Checkpoints

---

# What a checkpoint does

```mermaid {scale: 0.85}
flowchart LR
  A[Start: note redo LSN] --> B[Flush dirty buffers] --> C[Write checkpoint record] --> D[Update control file]
```

- Crash recovery starts from the **redo** position
- WAL older than that is no longer needed for crash recovery
- A checkpoint is **not** a backup

```sql
SELECT checkpoint_lsn, redo_lsn, redo_wal_file FROM pg_control_checkpoint();
```

---

# Triggers

| Trigger | When |
|---|---|
| Time | `checkpoint_timeout` elapsed |
| WAL volume | Approaching `max_wal_size` |
| Request | `CHECKPOINT` |
| Server events | Clean shutdown, base backup start and others |

```sql
GRANT pg_checkpoint TO dba_role;   -- PostgreSQL 15+
CHECKPOINT;
```

Manual checkpoints add I/O and full-page images.

---

# Frequency trade-off

|  | More frequent | Less frequent |
|---|---|---|
| Crash recovery | Shorter | Longer |
| Data-page writes | More | Fewer |
| Full-page images | More | Fewer |
| WAL kept on disk | Less | More |

---
layout: section
---

# 6. Checkpoint configuration

---
zoom: 0.9
---

# Parameters

| Parameter | Purpose |
|---|---|
| `checkpoint_timeout` | Longest time between checkpoints |
| `max_wal_size` | WAL volume that triggers one |
| `min_wal_size` | WAL kept for recycling |
| `checkpoint_completion_target` | Spread writes over the interval |
| `checkpoint_warning` | Warn when WAL forces them too often |
| `full_page_writes` | Torn-page protection |
| `wal_compression` | Compress full-page images |

---

# max_wal_size is a soft limit

- A WAL-driven checkpoint starts **before** this much new WAL: roughly `max_wal_size / (1 + checkpoint_completion_target)`
- With 4GB and 0.9, about 2GB
- `pg_wal` can exceed it: failed archiving, slots, `wal_keep_size`, bursts

In a test with `max_wal_size = 64MB` and a broken archive, `pg_wal` reached **112 MB**.

---

# min_wal_size

- Below this, old segments are recycled rather than removed
- Avoids creating new files during bursts
- It is not the total maximum

```sql
SHOW max_wal_size;
SHOW min_wal_size;
```

---

# Example and apply

```ini
checkpoint_timeout = '15min'
checkpoint_completion_target = 0.9
max_wal_size = '4GB'
min_wal_size = '1GB'
```

```sql
ALTER SYSTEM SET max_wal_size = '4GB';
SELECT pg_reload_conf();
SHOW max_wal_size;
```

Illustrative values. These four reload; `wal_level`, `archive_mode` and `wal_buffers` need a restart.

---

# Check the settings

```sql
SELECT name, setting, unit, context, pending_restart, source
FROM pg_settings
WHERE name LIKE 'checkpoint%'
   OR name IN ('max_wal_size','min_wal_size',
               'full_page_writes','wal_compression')
ORDER BY name;
```

---

# Statistics: PostgreSQL 17+

```sql
SELECT num_timed, num_requested, write_time, sync_time,
       buffers_written, stats_reset
FROM pg_stat_checkpointer;
```

---

# Statistics: PostgreSQL 16 and older

```sql
SELECT checkpoints_timed, checkpoints_req,
       checkpoint_write_time, checkpoint_sync_time,
       buffers_checkpoint, stats_reset
FROM pg_stat_bgwriter;
```

Many requested checkpoints compared with timed ones suggests `max_wal_size` is too small (manual and backup requests count too).

---

# Logs

```text
LOG:  checkpoint starting: wal
LOG:  checkpoint complete: wrote ... write=... s, sync=... s, total=... s
LOG:  checkpoints are occurring too frequently (N seconds apart)
```

- `log_checkpoints` is on by default since PostgreSQL 15
- Watch the reason, duration, write and sync time

---

# Tuning workflow

1. Baseline WAL and checkpoint statistics
2. Measure normal and peak WAL rate
3. Review frequency and duration
4. Check archive and slot retention
5. Check disk capacity and I/O
6. Change **one** setting
7. Observe under real workload
8. Compare performance and recovery time
9. Record the change and rollback value

---
layout: section
---

# 7. Retention and disk

---

# Why WAL stays

| Reason | Look at |
|---|---|
| Needed for crash recovery | Checkpoint statistics |
| Waiting for archive | `pg_stat_archiver` |
| Replication slot | `pg_replication_slots` |
| `wal_keep_size` | Settings |
| Recycling reserve | `min_wal_size` |

---

# Replication slots

```sql
SELECT slot_name, slot_type, active, restart_lsn,
       confirmed_flush_lsn, wal_status, safe_wal_size
FROM pg_replication_slots;

SELECT slot_name, active,
       pg_size_pretty(pg_wal_lsn_diff(
         pg_current_wal_lsn(), restart_lsn)) AS retained_wal
FROM pg_replication_slots
WHERE restart_lsn IS NOT NULL;
```

- `wal_status` and `safe_wal_size`: PostgreSQL 13+
- `confirmed_flush_lsn` applies to logical slots

---

# Idle slots

- An idle slot holds WAL until the disk fills
- Do **not** drop it just because it is idle: find the owner
- `max_slot_wal_keep_size` caps the retention (default: unlimited)
- Past the cap the slot becomes `lost` and the consumer must be rebuilt
- PostgreSQL 18 adds `idle_replication_slot_timeout`

---

# wal_keep_size and the archive

```sql
SHOW wal_keep_size;
SHOW max_slot_wal_keep_size;
```

- `wal_keep_size`: minimum WAL kept for standbys, without a slot
- Not a substitute for slots or backups
- Archive retention is separate: an archived file may still be needed for PITR

---

# Capacity estimate

```text
WAL generated = average rate x time
8 MB/s x 3,600 s = 28,800 MB per hour
```

- Reserve for peak load, full-page images and archive outages
- Add replica lag and slot retention
- Keep a recovery margin
- Never size the volume from `max_wal_size` alone

---

# Check the disk

```sql
SHOW data_directory;
```

```bash
df -hT
du -sh "$PGDATA/pg_wal"
findmnt -T "$PGDATA"
```

Monitor the data filesystem and the archive destination.

---

# Safe response to growth

1. Confirm which filesystem and directory
2. Check archive failures
3. Check slots and owners
4. Check standby and consumer lag
5. Restore the failed path or consumer
6. Extend storage if needed
7. Let PostgreSQL recycle WAL
8. Verify recovery coverage
9. Record cause and prevention

---

# Never remove WAL by hand

- Do not delete, move or rename files in `pg_wal`
- It can make the cluster unrecoverable
- A full WAL filesystem can stop PostgreSQL: treat it as a high-priority incident
- Add space first, then fix the cause

Test result: once the archive was restored, PostgreSQL caught up and `pg_wal` shrank by itself after checkpoints.

---
layout: section
---

# 8. Monitoring

---

# pg_stat_wal by version

```sql
-- all versions 14+
SELECT wal_records, wal_fpi, wal_bytes,
       wal_buffers_full, stats_reset
FROM pg_stat_wal;

-- PostgreSQL 14 to 17 only
SELECT wal_write, wal_sync, wal_write_time, wal_sync_time
FROM pg_stat_wal;
```

PostgreSQL **18 removed** these four columns. Timing needs `track_wal_io_timing = on`.

---

# WAL I/O: PostgreSQL 18

```sql
SELECT backend_type, context, writes, write_bytes,
       write_time, fsyncs, fsync_time
FROM pg_stat_io
WHERE object = 'wal';
```

---

# Replication and WAL size

```sql
SELECT application_name, client_addr, state, sync_state,
       sent_lsn, write_lsn, flush_lsn, replay_lsn,
       pg_size_pretty(pg_wal_lsn_diff(
         pg_current_wal_lsn(), replay_lsn)) AS replay_lag
FROM pg_stat_replication;

SELECT count(*), pg_size_pretty(sum(size)) FROM pg_ls_waldir();
```

Run on the primary. Also watch filesystem metrics.

---

# Metrics that matter

| Metric | Why |
|---|---|
| WAL bytes and records | Load and capacity |
| Full-page images | Checkpoint overhead |
| Buffers full | Buffer pressure |
| Archive failures and age | Recovery coverage |
| `pg_wal` size | Disk pressure |
| Slot retained bytes, replica lag | Growth and HA |
| Checkpoint count and time | I/O behavior |

---

# Dashboards and alerts

<div class="grid grid-cols-2 gap-8">
<div>

## Panels

- WAL bytes per second
- Archive failures and age
- WAL filesystem use
- Slot and replica lag
- Checkpoints

</div>
<div>

## Alert on

- Failures rising
- Stale archive during writes
- Low free space or time to full
- Idle slot with large WAL
- Recovery window not covered

</div>
</div>

Check your exporter's `/metrics`: names vary by version.

---
layout: section
---

# 9. Troubleshooting

---

# Archive command failing

<div class="grid grid-cols-2 gap-8">
<div>

## Symptoms

- `failed_count` rises
- Success time stops
- `pg_wal` grows
- Errors in logs

</div>
<div>

## Causes

- Destination full
- Permissions or missing mount
- Network failure
- Bad command or name collision

</div>
</div>

```sql
SELECT * FROM pg_stat_archiver;
SHOW archive_command;
```

Restore the destination. Do not delete the queued WAL.

---

# WAL directory keeps growing

```sql
SELECT * FROM pg_replication_slots;
SELECT * FROM pg_stat_archiver;
SELECT * FROM pg_stat_replication;
```

Likely: archive backlog, idle slot, lagging replica or a burst of writes.

---

# Frequent checkpoints or high WAL

- Compare requested with timed checkpoints
- Look for I/O spikes and more full-page images
- Check bulk loads, update rates, index builds, maintenance, retries
- Raise `max_wal_size` only after checking disk and recovery time

---

# Replica cannot continue

- Check replica logs and the slot state
- Is the segment in the archive?
- Review `wal_keep_size`, `max_slot_wal_keep_size`, lag and timelines
- It may need a new base backup

Raising retention does **not** bring back removed WAL.

---

# Slow writes and spikes

<div class="grid grid-cols-2 gap-8">
<div>

## Slow WAL sync

- Storage latency
- Mount health
- Controller cache
- Virtual storage contention
- `wal_sync_method`

</div>
<div>

## Checkpoint spikes

- Duration and dirty volume
- Storage throughput
- Completion target
- Concurrent load
- Background writer

</div>
</div>

Never disable `fsync` as a workaround.

---
layout: section
---

# 10. Recovery, labs, checklist

---

# Crash recovery

```mermaid {scale: 0.9}
flowchart LR
  A[Unclean stop] --> B[Read control file] --> C[Find redo LSN] --> D[Replay WAL] --> E[Open]
```

```text
LOG:  database system was not properly shut down; automatic recovery in progress
LOG:  redo starts at 0/C76FC98
LOG:  redo done at 0/C784DB8
```

- PostgreSQL uses redo; there is no undo log
- Uncommitted changes stay invisible through MVCC

---

# Settings that protect it

| Setting | Risk if weakened |
|---|---|
| `fsync = off` | Unrecoverable corruption after OS or power failure |
| `full_page_writes = off` | Torn pages cannot be repaired |
| `synchronous_commit = off` | Recent commits lost |

---

# Crash recovery versus PITR

|  | Crash recovery | PITR |
|---|---|---|
| Purpose | Consistency after a crash | Return to a chosen point |
| Starts from | Last checkpoint | Base backup |
| WAL from | `pg_wal` | Archive |
| Ends at | Latest state | Time, LSN, XID or restore point |

---
zoom: 0.9
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | WAL location | 8 | Compare checkpoint settings |
| 2 | Measure WAL | 9 | Retained WAL |
| 3 | `pg_waldump` | 10 | Capacity worksheet |
| 4 | WAL buffers | 11 | Grafana dashboard |
| 5 | Archiving | 12 | Crash recovery |
| 6 | Archive failure | 13 | WAL and PITR |
| 7 | Checkpoints | 14 | Incident tabletop |

---

# Lab 12: force a real crash recovery

A clean stop does **not** trigger recovery. On a disposable cluster only:

```sql
CREATE TABLE k(v int);
INSERT INTO k VALUES (42);
```

```bash
pg_ctl -D /path/to/lab/data stop -m immediate
pg_ctl -D /path/to/lab/data -l lab.log start
```

Check the log for automatic recovery, then confirm the row exists.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

- WAL location, segment size, baseline
- Capacity planned
- Durability needs documented
- Archive tested and monitored
- Retention protects PITR
- Checkpoint frequency monitored

</div>
<div>

- Slots inventoried, idle ones alerted
- Standby lag watched
- Time-to-full alert
- Growth runbook
- Storage expansion process
- Recovery tested

</div>
</div>

---

# What you must master

- Explain why WAL grows
- Identify **what** is retaining it
- Tell archive backlog from slot retention
- Tune checkpoints from measurements
- Explain crash recovery and PITR

Suggested effort: **16–19 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 09

## Vacuum and Autovacuum Management

[PostgreSQL documentation](https://www.postgresql.org/docs/)
