---
theme: default
title: PostgreSQL Backup and Recovery
info: Module 07 - dumps, base backups, WAL, PITR and disaster recovery
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Backup and Recovery

Module 07 · Dumps, base backups, WAL, PITR and disaster recovery

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Protect PostgreSQL data and **recover** it after mistakes, corruption, storage failure, host loss or a site disaster.

A backup strategy succeeds only when you can restore the required data within your recovery objectives.

Lab: a disposable cluster, separate backup storage, a separate recovery instance.

---

# Safety rules

1. A successful backup command does not prove it can be restored
2. Never `cp` or `rsync` a live data directory and call it a backup
3. A base backup needs the WAL that makes it consistent
4. Keep backups and WAL outside the primary's failure domain
5. Never delete files from `pg_wal`
6. Never overwrite a live `PGDATA` in an exercise
7. Test on an isolated target with the right major version
8. Protect credentials, keys, config files and role dumps
9. Retention must not remove WAL still needed
10. Record recovery results, not just exit codes

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Architecture
2. Logical backups
3. Restore and formats
4. Physical backups
5. WAL archiving

</div>
<div>

6. Point-in-time recovery
7. Testing and validation
8. Automation and retention
9. DR, RPO and RTO
10. Labs and checklist

</div>
</div>

---
layout: section
---

# 1. Architecture

---

# What backups protect against

<div class="grid grid-cols-2 gap-8">
<div>

- `DROP TABLE`, bad updates
- Application bugs, bad deployments
- Data corruption
- Storage or filesystem failure
- Host or VM loss

</div>
<div>

- Ransomware, malicious deletion
- Site disasters
- Failed upgrades and migrations
- Administrator error

</div>
</div>

**Replication is not a backup.** A `DROP TABLE` replicates to the standby.

---

# Logical versus physical

| Area | Logical | Physical |
|---|---|---|
| Contents | SQL-level schema and data | Cluster files |
| Tools | `pg_dump`, `pg_dumpall` | `pg_basebackup`, backup tools |
| Scope | Database or objects | Whole cluster |
| Portability | Migration, selective restore | Same major version and platform |
| PITR | No | Yes, with WAL |
| Typical use | Object recovery, exports | Full recovery |

Production usually uses both.

---

# Backup architecture

```mermaid {scale: 0.9}
flowchart LR
  P[Primary] --> L[pg_dump] --> R[Dump repository]
  P --> B[Base backup] --> S[Base repository]
  P --> W[WAL archive] --> Q[WAL repository]
  S --> X[Restore and replay]
  Q --> X --> T[Recovery target]
```

WAL goes with **physical** base backups. It cannot be replayed onto a logical dump.

---

# Define the scope

<div class="grid grid-cols-2 gap-8">
<div>

- Schemas and data
- Roles and memberships
- Tablespace layout
- Extensions and libraries
- WAL archives

</div>
<div>

- `postgresql.conf`, HBA, ident files
- TLS certificates and keys
- Backup metadata and manifests
- Application config and secrets

</div>
</div>

A database dump does not include configuration or external dependencies.

---

# Choose by need

| Need | Approach |
|---|---|
| Export one database | `pg_dump` |
| Restore selected tables | Custom or directory dump |
| Roles and tablespaces | `pg_dumpall --globals-only` |
| Full cluster recovery | Base backup plus WAL |
| Undo a mistake at a point in time | Base backup, WAL archive, PITR |
| Fast failover | Standby, plus tested backups |

---
layout: section
---

# 2. Logical backups

---

# What a logical backup gives you

<div class="grid grid-cols-2 gap-8">
<div>

## Strengths

- Restore single tables or schemas
- Migration between versions
- Plain SQL is readable

</div>
<div>

## Limits

- Large restores are slow
- No PITR
- Globals handled separately
- Nothing after the snapshot

</div>
</div>

Each `pg_dump` is a consistent snapshot of **one** database. Separate dumps are not synchronized with each other.

---

# Backup account

```sql
CREATE ROLE backup_user LOGIN;
GRANT pg_read_all_data TO backup_user;   -- PostgreSQL 14+

-- still required for each large object (PostgreSQL 16)
GRANT SELECT ON LARGE OBJECT <oid> TO backup_user;
```

- Without the large object grant the dump **fails**
- Tables with row-level security also stop the dump: use a role with `BYPASSRLS`
- `pg_read_all_data` is broad: it also reads `pg_authid`, including password verifiers
- Credentials go in `~/.pgpass` (mode `600`), never on the command line

---

# pg_dump basics

```bash
pg_dump --version

pg_dump -h db01.example.internal -p 5432 \
  -U backup_user -d appdb -Fc -f appdb.dump

pg_dump -d appdb -Fp -f appdb.sql          # plain SQL
pg_dump -d appdb -Fd -j 4 -f appdb_dir     # directory, parallel
pg_dump -d appdb -Ft -f appdb.tar          # tar
```

- An older `pg_dump` cannot dump a newer server
- `pg_dump` covers one database, without roles or tablespaces

---

# Select what to dump

```bash
pg_dump -d appdb --schema-only -f appdb_schema.sql
pg_dump -d appdb --data-only -Fc -f appdb_data.dump
pg_dump -d appdb --schema=sales -Fc -f sales.dump
pg_dump -d appdb --table=sales.orders -Fc -f orders.dump
pg_dump -d appdb --exclude-table='audit.large_history' \
  -Fc -f appdb_without_history.dump
```

- Selective dumps can omit dependencies: test the restore
- Data-only needs a compatible schema on the target

---

# Name and record each backup

```bash
backup_file="appdb_$(date -u +%Y%m%dT%H%M%SZ).dump"
pg_dump -d appdb -Fc -f "/backup/postgresql/${backup_file}"
```

<div class="grid grid-cols-2 gap-8">
<div>

- Source cluster and database
- Server and client versions
- Start and end time
- Command and exit status

</div>
<div>

- File size
- Checksum
- Encryption status
- Last restore test

</div>
</div>

---

# pg_dumpall

```bash
pg_dumpall -U postgres -f cluster_all.sql            # everything
pg_dumpall -U postgres --globals-only -f globals.sql # roles, tablespaces
pg_dumpall -U postgres --roles-only -f roles.sql
```

- Output is plain SQL only; no PITR
- Databases are dumped one at a time
- `globals.sql` contains password verifiers: protect it
- Common pattern: one `pg_dump` per database **plus** a globals dump

---

# Restore pg_dumpall output

```bash
psql -h target-db -U postgres -d postgres \
  -X -v ON_ERROR_STOP=1 -f cluster_all.sql
```

- Creates databases and connects to them
- Roles or tablespaces that already exist cause errors, and `ON_ERROR_STOP` halts there
- Test on an empty cluster, and review conflicts beforehand

---
layout: section
---

# 3. Restore and formats

---

# Format comparison

| Format | Output | Parallel dump | Parallel restore | Selective |
|---|---|---|---|---|
| Plain `-Fp` | SQL file | No | No | Edit SQL |
| Custom `-Fc` | One file | No | Yes | Yes |
| Directory `-Fd` | Directory | Yes | Yes | Yes |
| Tar `-Ft` | Tar file | No | No | Yes |

Custom is a good default. Use directory when the **dump** must be parallel.

---

# pg_restore

```bash
pg_restore --list appdb.dump            # inspect first
```

```sql
CREATE DATABASE appdb_restore OWNER app_owner TEMPLATE template0;
```

```bash
pg_restore -h target-db -U restore_user -d appdb_restore \
  --exit-on-error --verbose appdb.dump
```

- `template0` avoids clashes with objects added to `template1`
- Plain SQL dumps are restored with `psql`, not `pg_restore`
- Keep `psql` up to date: new dumps contain `\restrict` lines
- Run `ANALYZE` after the restore

---

# Restore options

| Option | Effect |
|---|---|
| `--create` | Creates the database named in the archive |
| `--clean --if-exists` | **Drops** objects, then recreates them |
| `--no-owner` | Skips original ownership |
| `--no-acl` | Skips grants and revokes |
| `--exit-on-error` | Stops at the first error |
| `-j N` | Parallel jobs (custom, directory) |

With `--create`, `-d` is only the database to connect to first. With `--create --clean`, the existing database is dropped. Check the target name.

---

# Selective restore

```bash
pg_restore --list appdb.dump > appdb.toc
# comment out unwanted lines with ;
pg_restore -d appdb_restore --use-list=appdb.toc appdb.dump

pg_restore -d appdb_restore --schema=sales appdb.dump
```

- Missing types, functions, schemas or referenced tables cause failures
- `--table` restores the table only, not its indexes and other dependents
- Warnings and skipped objects need investigation

---

# Parallel dump and restore

```bash
pg_dump -Fd -j 4 -d appdb -f appdb_dir
pg_restore -j 4 -d appdb_restore appdb_dir
```

- Dump uses `-j` + 1 connections
- More workers is not always faster: check CPU, IOPS, network, WAL, locks
- Some objects must still restore in order
- Keep and copy the **whole** directory

---

# Monitor a restore

```sql
SELECT pid, usename, application_name, state,
       wait_event_type, wait_event,
       now() - query_start AS query_age,
       left(query, 160) AS query
FROM pg_stat_activity
WHERE datname = 'appdb_restore'
ORDER BY query_start NULLS LAST;
```

Also watch disk space, WAL generation, replica lag and error output.

---

# Compression and encryption

- Custom and directory formats compress; methods depend on the version
- Compression trades CPU for storage and I/O: benchmark it
- A dump is **not** encrypted by itself
- Use encrypted storage or a backup platform with key management
- Store keys apart from the data: a lost key means a lost backup

---
layout: section
---

# 4. Physical backups

---

# What a recoverable base backup needs

- The base backup itself
- WAL that makes it consistent
- A continuous WAL archive for the recovery window
- Manifest and metadata
- Same major version, compatible platform, same extensions
- Configuration and tablespace paths

Restores the **whole cluster**, not one table.

---

# Ordinary file copies are unsafe

```bash
# UNSAFE on a running server
cp -a "$PGDATA" /backup/pgdata
```

- Files are captured at different moments
- Valid: `pg_basebackup`, backup APIs used by a tool, coordinated snapshots
- A cold copy needs a clean shutdown and every tablespace
- A storage snapshot needs cross-volume consistency, WAL and restore tests

---

# Replication role and access

```sql
CREATE ROLE physical_backup WITH LOGIN REPLICATION;
```

```ini
# pg_hba.conf: database column is "replication"
hostssl  replication  physical_backup  10.0.0.20/32  scram-sha-256
```

```sql
SELECT pg_reload_conf();
SHOW wal_level;
SHOW max_wal_senders;
SHOW max_replication_slots;
```

Set the role's password, and allow only the backup host.

---

# Run pg_basebackup

```bash
pg_basebackup -h db01.example.internal -p 5432 \
  -U physical_backup \
  -D /backup/pg_base/base_01 \
  -Fp -X stream -P
```

- `-D` must be empty or not exist
- `-X stream` includes the WAL needed for consistency (default)
- `-Ft` writes tar files that you extract into the right layout
- Tablespaces need separate paths: see `--tablespace-mapping`

---

# Verify and monitor

```bash
pg_verifybackup /backup/pg_base/base_01
```

```sql
SELECT * FROM pg_stat_progress_basebackup;
```

- Checks the manifest and file checksums
- Up to PostgreSQL 17 it needs a **plain** backup, not tar files
- It does not prove the cluster starts or the application works
- PostgreSQL 17 adds incremental backups (`pg_combinebackup` rebuilds them)

---
layout: section
---

# 5. WAL archiving

---

# Settings

```ini
wal_level = replica
archive_mode = on            # restart needed
archive_command = 'test ! -f /pgarchive/%f && cp %p /pgarchive/%f'
archive_timeout = 300        # seconds; choose from your RPO
```

- `%p` is the source path, `%f` the file name
- Without `archive_timeout`, a quiet server can leave WAL unarchived for a long time
- This `cp` example is illustrative: it does not guarantee durability

---

# Archive command rules

- Return success **only** when the file is safely stored
- On failure PostgreSQL retries, and `pg_wal` grows
- Never overwrite a different file with the same name
- Destination: separate failure domain, access-controlled, encrypted, monitored

```sql
SELECT name, setting, context, pending_restart
FROM pg_settings
WHERE name IN ('archive_mode','archive_command','archive_timeout');
```

---

# Monitor the archiver

```sql
SELECT archived_count, last_archived_wal, last_archived_time,
       failed_count, last_failed_wal, last_failed_time, stats_reset
FROM pg_stat_archiver;
```

- Alert on a rising `failed_count` or a stale `last_archived_time`
- Also: archive free space, WAL rate, backup age
- Check `pg_replication_slots`: slots also retain WAL
- **Never** delete from `pg_wal` by hand

---

# Continuous archiving

```text
Base backup -> restore files -> fetch WAL -> replay
                                   |-- to the end of the archive
                                   |-- or stop at a target (PITR)
```

- One missing segment stops recovery at the gap
- Every retained base backup needs its complete WAL chain
- Keep timeline history files
- Never mix WAL from different clusters

---
layout: section
---

# 6. Point-in-time recovery

---

# Targets

| Setting | Stops at |
|---|---|
| `recovery_target_time` | A timestamp (include the timezone) |
| `recovery_target_xid` | A transaction ID |
| `recovery_target_lsn` | A WAL position |
| `recovery_target_name` | A named restore point |
| `recovery_target = 'immediate'` | First consistent state |

Set only **one**. A target earlier than the base backup cannot be reached.

---

# Named restore point

```sql
SELECT pg_create_restore_point('before_release_2026_12');
SELECT pg_switch_wal();   -- send the segment to the archive
```

- Take the base backup **before** creating the restore point
- Needs `wal_level` of `replica` or higher
- Superuser only, unless `EXECUTE` is granted
- It is not a backup

---

# Recovery settings

```ini
restore_command = 'cp /pgarchive/%f %p'
recovery_target_name = 'before_release_2026_12'
# or: recovery_target_time = '2026-12-20 10:30:00+00'
recovery_target_action = 'pause'
recovery_target_timeline = 'latest'

archive_mode = off          # protect the production archive
port = 5433
```

A restored copy inherits production's settings. Left alone, it can write into the **production archive** after promotion.

---

# Signal file and start

```bash
touch /path/to/recovery/PGDATA/recovery.signal
chown postgres:postgres /path/to/recovery/PGDATA/recovery.signal
chmod 600 /path/to/recovery/PGDATA/recovery.signal

pg_ctl -D /path/to/recovery/PGDATA -l recovery.log start
```

- PostgreSQL 12+: normal settings plus `recovery.signal`
- PostgreSQL 11 and earlier: `recovery.conf`
- `restore_command` must return nonzero when a file is missing

---

# PITR workflow

1. Identify the incident and target from evidence
2. Preserve the original primary and archive
3. Choose a base backup that predates the target
4. Confirm the WAL is there
5. Prepare an isolated host
6. Restore the files, tablespaces and permissions
7. Set retrieval, target and `recovery.signal`
8. Start and watch the logs
9. Validate at the pause
10. Get approval, then promote
11. Document the recovery

---

# Inspect, then promote

```sql
SELECT pg_is_in_recovery(), pg_get_wal_replay_pause_state();

SELECT count(*) FROM sales.orders;   -- your validation queries

SELECT pg_wal_replay_resume();       -- ends recovery and promotes
```

- Promotion starts a new timeline
- At the pause, queries are read-only
- If the WAL ends before the target, startup **fails** with `recovery ended before configured recovery target was reached`

---

# Logs to watch

- Entering archive recovery
- WAL segments requested and restored
- `recovery stopping at ...`
- `pausing at the end of recovery`
- Missing WAL or timeline errors

Messages that a `.history` file or the next segment cannot be copied are often normal.

---
layout: section
---

# 7. Testing and validation

---

# Why backups fail at restore

<div class="grid grid-cols-2 gap-8">
<div>

- Incomplete archive or missing WAL
- Corrupt data
- Wrong version
- Missing extension

</div>
<div>

- Permissions or tablespace path
- Lost encryption key
- Missing global objects
- Wrong procedure

</div>
</div>

---

# Types of test

| Test | Proves |
|---|---|
| Archive listing | The table of contents is readable |
| Checksum or manifest | Files are unchanged |
| Isolated restore | It can be restored |
| Application check | The application works on it |
| PITR test | Base backup and WAL chain work |
| DR exercise | People and process meet RPO and RTO |

---

# Validation layers

```bash
pg_restore --list /backup/appdb.dump > /tmp/appdb.toc

cd /backup && sha256sum appdb.dump > appdb.dump.sha256
sha256sum -c appdb.dump.sha256
```

- Exit status, file exists, plausible size
- Listing and checksum are **not** a restore test
- A relative file name keeps the checksum valid after copying

---

# After a restore

```sql
SELECT count(*) FROM sales.orders;
SELECT extname, extversion FROM pg_extension ORDER BY 1;
```

```text
\dn+   \dt *.*   \di *.*   \df *.*   \dp
```

- Schemas, constraints, indexes, functions, grants, sequences, large objects
- Application: login, reads, controlled writes, reports, jobs
- Never point production applications at the test instance

---

# Recovery test report

<div class="grid grid-cols-2 gap-8">
<div>

- Backup ID, type, format
- Source and target versions
- Start and finish times
- Recovered point in time

</div>
<div>

- Errors and warnings
- Validation and application results
- Measured RTO and data loss
- Follow-up actions

</div>
</div>

---
layout: section
---

# 8. Automation and retention

---
zoom: 0.95
---

# Logical backup script

```bash
#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

mkdir -p /backup/postgresql/logical /var/log/postgresql-backup
exec >>/var/log/postgresql-backup/appdb.log 2>&1
cd /backup/postgresql/logical

NAME="appdb_$(date -u +%Y%m%dT%H%M%SZ).dump"
trap 'echo FAILED; rm -f "$NAME.partial"' ERR

echo "start $(date -u -Is)"
pg_dump -h 127.0.0.1 -U backup_user -d appdb -Fc \
  -f "$NAME.partial"
pg_restore --list "$NAME.partial" >/dev/null
mv "$NAME"{.partial,}
sha256sum "$NAME" \
  > "$NAME.sha256"
echo "done $NAME"
stat -c '%s bytes' "$NAME"
```

---

# Schedule without overlap

```cron
0 1 * * * flock -n /run/lock/pg-backup/logical.lock /usr/local/sbin/pg-logical-backup.sh
```

- Put `flock` in the scheduled command itself
- The lock directory must be writable by the service account
- A `.partial` file is never mistaken for a good backup
- Systemd timers add service status and journal logs

---

# Alert and track

<div class="grid grid-cols-2 gap-8">
<div>

## Alert when

- A job fails
- Size is unexpectedly small
- Validation fails
- Backup is too old
- Repository is nearly full

</div>
<div>

## Record

- ID, cluster, type
- Start, end, status
- Size, checksum, location
- WAL range
- Last restore test, expiry

</div>
</div>

Monitor the notification system too.

---

# Retention example

| Backup | Keep (illustrative) |
|---|---|
| Daily logical | 14 days |
| Weekly logical | 8 weeks |
| Monthly | 12 months |
| Base backups | Enough for the recovery window |
| WAL | Unbroken for every retained base backup |
| Off-site copies | Per DR policy |

Business, security and compliance owners approve the real values.

---

# Before deleting

- Identify dependencies
- Confirm a newer valid backup exists
- Confirm WAL coverage remains
- Check legal holds and off-site copies
- Log the deletion

Age-only deletion of WAL can break a base backup. No broad `rm` on the repository.

---

# Protect the repository

- Encrypt at rest and in transit
- Role-based access and audit logs
- Immutable or write-once copies
- Separate credentials and network paths from production
- Off-site or cross-region copy
- Periodic access review

---
layout: section
---

# 9. DR, RPO and RTO

---

# Failure scenarios

| Scenario | Recovery |
|---|---|
| Table dropped | Restore a dump, or PITR to a separate instance |
| Corruption | Physical restore and WAL, then validate |
| Primary lost | Promote a standby if safe, else restore |
| Storage failure | Restore to new storage |
| Site outage | Activate the DR site |
| Ransomware | Isolate, restore immutable backups |
| Failed upgrade | Pre-upgrade backup or rollback plan |

---

# DR runbook

1. Declare the incident and severity
2. Name who decides
3. Identify affected services
4. Preserve the original data
5. Choose method, backup and WAL
6. Provision and restore
7. Validate database and application
8. Cut over
9. Monitor and communicate
10. Fail back
11. Review

---

# Cutover and failback

- Keep the recovered system isolated until validated
- Never let applications write to both systems
- Check DNS, load balancers and pools
- Do not just restart the old primary after a promotion
- Decide which cluster is authoritative

Recover the backup keys and credentials in every DR exercise.

---

# RPO and RTO

| Metric | Question | Example |
|---|---|---|
| **RPO** | How much data can we lose? | 15 minutes |
| **RTO** | How long can we be down? | 2 hours |

- Backup frequency alone does not set RPO
- A daily dump cannot meet a 15 minute RPO
- RTO includes detection, decisions, provisioning, restore, validation and cutover

---

# Example service tiers

| Tier | RPO | RTO | Direction |
|---|---|---|---|
| Critical | Seconds to minutes | Under an hour | HA plus backups, tested failover |
| Important | 15–60 min | 1–4 h | WAL archiving, ready infrastructure |
| Standard | Hours | 4–12 h | Scheduled, tested backups |
| Non-critical | 24 h | 24–72 h | Daily backups, manual recovery |

Examples only. The business approves targets; testing shows whether you meet them.

---

# Measure the real numbers

<div class="grid grid-cols-2 gap-8">
<div>

## RPO

- Last successful transaction
- Latest archived WAL
- Latest recoverable time in tests
- Replica state

</div>
<div>

## RTO stages

- Declaration and access
- Restore
- WAL replay
- Database and application checks
- Traffic cutover

</div>
</div>

---
layout: section
---

# 10. Labs and checklist

---
zoom: 0.9
---

# Hands-on labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Logical backup | 8 | Restore a base backup |
| 2 | Plain dump and restore | 9 | Named restore point PITR |
| 3 | Globals dump | 10 | PITR before a mistake |
| 4 | Selective restore | 11 | Automation |
| 5 | Parallel benchmark | 12 | Retention policy |
| 6 | `pg_basebackup` | 13 | RTO measurement |
| 7 | WAL archiving | 14 | DR exercise |

Lab 8: add `recovery.signal`. Lab 9: take a base backup **before** step 1.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Scope and versions recorded
- Globals included
- Backups off the primary
- Encryption and keys handled
- Archive listing and checksums
- Manifest verified

</div>
<div>

- Archive failures alert
- Slots monitored
- Restore and PITR tested
- Deletions controlled
- RPO and RTO approved and measured
- Runbook and contacts current

</div>
</div>

---
zoom: 0.8
---

# Quick reference

| Task | Command |
|---|---|
| Custom dump | `pg_dump -Fc` |
| Globals | `pg_dumpall --globals-only` |
| Parallel restore | `pg_restore -j 4` |
| Plain restore | `psql -X -v ON_ERROR_STOP=1 -f` |
| Base backup | `pg_basebackup` |
| Verify | `pg_verifybackup` |
| Archiver | `pg_stat_archiver` |
| Restore point | `pg_create_restore_point()` |
| WAL size | `pg_ls_waldir()` |

---

# What you must master

- Pick logical or physical from the recovery need
- Restore a dump, and rebuild a cluster from a base backup
- Replay WAL to a chosen point
- Keep retention from breaking WAL chains
- **Prove** recovery with a documented test

Suggested effort: **18–22 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 08

## WAL and Checkpoint Management

[PostgreSQL documentation](https://www.postgresql.org/docs/)
