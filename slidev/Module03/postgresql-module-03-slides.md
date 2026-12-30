---
theme: default
title: PostgreSQL Installation and Configuration
info: Module 03 - practical guide to installing, configuring and operating PostgreSQL on Linux
colorSchema: light
lineNumbers: false
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Installation and Configuration

Module 03 · Architecture, installation, configuration and operations on Linux

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Install, initialize, configure and operate PostgreSQL on Linux **safely**.

- Ubuntu/Debian and RHEL-family procedures
- Recommended lab: Ubuntu Server 24.04 LTS in a disposable VM
- Check every command against the exact OS and PostgreSQL release

<div class="mt-6 p-4 border-l-4 border-red-500 bg-red-50">

**Never** run `initdb` against an existing database directory, and never delete, reinitialize or overwrite a production `PGDATA`. Do not mix commands from different packaging methods.

</div>

---

# Learning outcomes

<div class="grid grid-cols-2 gap-8">
<div>

- Explain the process architecture
- Choose an installation method
- Install from packages
- Know when to build from source
- Initialize a cluster
- Locate config, data, WAL and logs

</div>
<div>

- Configure the three config files
- Apply reload vs restart correctly
- Manage the service safely
- Configure network access
- Run multiple instances
- Plan version lifecycle

</div>
</div>

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Architecture
2. Planning the installation
3. Package installation
4. Source installation
5. Cluster initialization
6. Services and directories

</div>
<div>

7. Configuration files
8. Parameters, reload and restart
9. Networking
10. Multiple instances and versions
11. Validation and troubleshooting
12. Labs and checklist

</div>
</div>

---
layout: section
---

# 1. Architecture

---

# Key terms

| Term | Meaning |
|---|---|
| Software installation | Executables, libraries, tools and supporting files |
| Database cluster | Databases managed by one server instance |
| Database | A logical database inside a cluster |
| Schema | A namespace within a database |
| Instance / server | Running process family serving a cluster |
| Data directory | Location of persistent data and related config files |

A separate cluster has its own data directory, configuration, catalogs, port and lifecycle.

---

# High-level architecture

```mermaid {scale: 0.55}
flowchart LR
  A[Applications / DBA tools] --> B[Clients: psql, JDBC, ODBC]
  B -->|TCP or Unix socket| P[Postmaster]
  P --> C[Client backends]
  P --> W[Background processes]
  C --> S[Shared memory]
  W --> S
  S --> D[Data files, WAL, temp files]
  D --> L[Linux filesystem and storage]
```

---
zoom: 0.88
---

# Process-based architecture

One dedicated **backend process per client connection**.

| Process | Role |
|---|---|
| Postmaster | Supervises startup, shutdown and connections |
| Background writer | Writes dirty shared buffers |
| Checkpointer | Performs checkpoints |
| WAL writer | Writes WAL buffers |
| Autovacuum launcher / workers | Automatic maintenance |
| Archiver | Archives completed WAL segments |
| Startup process | Crash recovery |
| WAL sender / receiver | Streaming replication |

---

# Memory and query path

<div class="grid grid-cols-2 gap-8">
<div>

## Memory

- **Shared:** shared buffers, WAL structures
- **Private:** per-backend query work
- Summing backend RSS can double-count shared pages

</div>
<div>

## SQL path

1. Client sends SQL
2. Parse
3. Analyze and rewrite
4. Plan
5. Execute
6. Read or modify data
7. WAL protects changes
8. Return results

</div>
</div>

---

# Cluster, databases and Linux

<div class="grid grid-cols-2 gap-8">
<div>

```text
Instance
└── Cluster: /var/lib/postgresql/17/main
    ├── postgres
    ├── template0
    ├── template1
    ├── application_db
    └── reporting_db
```

</div>
<div>

## PostgreSQL relies on Linux for

- Process scheduling and memory
- Filesystem and block I/O
- TCP and Unix sockets
- Users and groups
- Service supervision
- Time and logging

Diagnose **both** the database and the host.

</div>
</div>

---
layout: section
---

# 2. Planning the installation

---
zoom: 0.92
---

# Plan before installing

| Item | Question |
|---|---|
| Version | Which supported major release? |
| Distribution | Is the OS release supported? |
| Method | Distribution, PGDG or source? |
| CPU, RAM, storage | Workload? Where do data, WAL, logs, backups go? |
| Network and auth | Who connects, and how do they authenticate? |
| Role | Standalone, primary, standby or development? |
| Monitoring and lifecycle | Who watches, patches and upgrades it? |

Do not pick a version just because it is newest: check application and extension compatibility.

---

# Check for existing installations first

```bash
cat /etc/os-release
uname -m
command -v psql || true
psql --version 2>/dev/null || true

# Ubuntu/Debian
dpkg -l | grep -i postgresql
apt-cache policy postgresql

# RHEL family
rpm -qa | grep -i postgres
dnf list installed '*postgres*'

# Running services and processes
systemctl list-units --type=service | grep -i postgres
pgrep -a postgres
```

Do not install blindly on a host that may already contain clusters.

---

# Installation methods

| Method | Use when |
|---|---|
| Distribution packages | Default release version is acceptable |
| PGDG packages | You need a specific major version |
| Source build | Development, patches, custom options or prefix |
| Containers / managed service | Outside the scope of this module |

Before adding a repository, verify the official instructions, OS codename, architecture, signing keys, target version and upgrade path.

---
layout: section
---

# 3. Package installation

---

# Ubuntu / Debian

## Distribution default

```bash
sudo apt update
apt-cache policy postgresql
sudo apt install postgresql postgresql-contrib
```

## Selected major version (after configuring PGDG)

```bash
sudo apt update
sudo apt install postgresql-17 postgresql-client-17
/usr/lib/postgresql/17/bin/postgres --version
pg_lsclusters
```

`17` is only an example: use the approved version. Follow the current guide at [postgresql.org/download/linux/ubuntu](https://www.postgresql.org/download/linux/ubuntu/)

---

# RHEL family

```bash
# RHEL 8/9 module streams (RHEL 10 has no modules)
sudo dnf module list postgresql
sudo dnf search postgresql-server

sudo dnf install postgresql-server postgresql
sudo postgresql-setup --initdb
```

- The setup utility and its behavior vary by release
- For PGDG RPMs see [postgresql.org/download/linux/redhat](https://www.postgresql.org/download/linux/redhat/)
- Do not mix distribution and PGDG packages without checking conflicts and repository priority

---

# Verify the installation

```bash
postgres --version        # or /usr/lib/postgresql/<major>/bin/postgres --version
psql --version
pg_config --version
sudo -u postgres psql -c 'SELECT version();'
```

```bash
pg_config --bindir
pg_config --sharedir
pg_config --pkglibdir
```

```sql
SELECT name, default_version, installed_version
FROM pg_available_extensions
ORDER BY name;
```

**Available** does not mean **installed** in a database.

---

# Packages: advantages and cautions

<div class="grid grid-cols-2 gap-8">
<div>

## Advantages

- Managed updates
- Service units
- Standard layout
- Dependency handling
- Easier inventory and compliance

</div>
<div>

## Cautions

- Layout differs between distributions
- Default version may not fit the application
- Metapackages follow the distribution's choice
- Config and data may be separated
- Extensions must match the major version

</div>
</div>

---
layout: section
---

# 4. Source installation

---

# When to build from source

<div class="grid grid-cols-2 gap-8">
<div>

## Good reasons

- Developing PostgreSQL
- Testing a patch
- Special compiler options
- Custom prefix
- Reproducible internal build

</div>
<div>

## You then own

- Dependencies and security rebuilds
- systemd unit and service account
- Logs, PATH and environment
- Extension rebuilds
- Upgrades, backup, monitoring

</div>
</div>

For normal production servers, prefer packages.

---

# Build and install

```bash
sudo apt install build-essential libreadline-dev zlib1g-dev \
  flex bison libssl-dev libicu-dev      # illustrative, not complete

tar -xf postgresql-<version>.tar.bz2    # verify checksum first
cd postgresql-<version>

./configure --help
./configure --prefix=/opt/postgresql/<major>
make -j"$(nproc)"
make check                              # run as a non-root user
sudo make install
```

Source: [postgresql.org/ftp/source](https://www.postgresql.org/ftp/source/). A successful build is not a validated production deployment.

---

# Service account and environment

```bash
sudo useradd --system --create-home \
  --home-dir /var/lib/postgresql-source \
  --shell /usr/sbin/nologin postgres-src

sudo mkdir -p /data/postgresql-source
sudo chown postgres-src:postgres-src /data/postgresql-source
sudo chmod 700 /data/postgresql-source

export PATH=/opt/postgresql/<major>/bin:$PATH
export PGDATA=/data/postgresql-source
```

- Keep it separate from the packaged `postgres` account
- Services need their own environment, not a shell profile
- Build native extensions against the matching headers

---
layout: section
---

# 5. Cluster initialization

---

# Initialization workflow

```mermaid {scale: 0.7}
flowchart LR
  A[1. Install binaries] --> B[2. Service account] --> C[3. Empty directory] --> D[4. Ownership 0700] --> E[5. initdb]
```

```mermaid {scale: 0.7}
flowchart LR
  F[6. Configure] --> G[7. Service unit] --> H[8. Start] --> I[9. Validate] --> J[10. Backup, monitoring]
```

```bash
sudo ls -la /data/postgresql-source
sudo find /data/postgresql-source -mindepth 1 -maxdepth 1 -print
```

Proceed only when the target is **confirmed empty** and the change is approved.

A database "cluster" is not an HA cluster: one standalone instance is a cluster.

---

# Creating a cluster

## Debian / Ubuntu (a default cluster may already exist)

```bash
pg_lsclusters
sudo pg_createcluster <major> <cluster-name>
```

## Source / manual

```bash
sudo -u postgres-src /opt/postgresql/<major>/bin/initdb \
  -D /data/postgresql-source
```

- Run as the service account, never root
- `initdb` creates the cluster but does **not** start it
- Creates `postgres`, `template0`, `template1`

---
zoom: 0.85
---

# Important initdb options

| Option | Purpose |
|---|---|
| `-D`, `--pgdata` | Data directory |
| `-U`, `--username` | Bootstrap superuser name |
| `-E`, `--encoding` | Default encoding |
| `--locale` | Cluster locale |
| `-k`, `--data-checksums` | Enable data checksums |
| `-A`, `--auth` | Default authentication method |
| `-X`, `--waldir` | Separate WAL directory |

From PostgreSQL 18, checksums are **on by default** (`--no-data-checksums` disables them). `pg_upgrade` needs both clusters to match.

---

# Locale, checksums and authentication

```bash
locale -a
```

```sql
SELECT datname, pg_encoding_to_char(encoding), datcollate, datctype
FROM pg_database;

SHOW data_checksums;
```

- Locale affects sorting and collation; OS library changes can affect indexes
- Changing checksums later requires a planned offline procedure
- Review the generated `pg_hba.conf` immediately
- Applications must never use the superuser role

---

# Common initdb errors

| Error | Likely cause | Investigate |
|---|---|---|
| Permission denied | Owner or parent permissions | `namei -l`, `stat`, `id` |
| Directory not empty | Existing files or cluster | Inspect; never delete blindly |
| Cannot create directory | Missing parent or mount | Mount and permissions |
| Locale not supported | Locale not installed | `locale -a` |
| Shared library error | Missing dependency | Package or build dependencies |
| Command not found | Not in PATH | `pg_config --bindir` |

---
layout: section
---

# 6. Services and directories

---

# Service management

<div class="grid grid-cols-2 gap-6">
<div>

## Debian / Ubuntu

```bash
pg_lsclusters
sudo pg_ctlcluster <major> <name> status
sudo pg_ctlcluster <major> <name> start
sudo pg_ctlcluster <major> <name> stop
sudo pg_ctlcluster <major> <name> reload
sudo pg_ctlcluster <major> <name> restart
```

</div>
<div>

## RHEL family

```bash
systemctl list-unit-files \
  | grep -i postgres
sudo systemctl status <unit>
sudo systemctl start <unit>
```

</div>
</div>

Do not assume the cluster is named `main` or the unit `postgresql`. Discover it.

---

# pg_ctl for manual instances

```bash
sudo -u postgres-src /opt/postgresql/<major>/bin/pg_ctl \
  -D /data/postgresql-source status

sudo -u postgres-src /opt/postgresql/<major>/bin/pg_ctl \
  -D /data/postgresql-source \
  -l /data/postgresql-source/server.log start
```

## Verify health

```bash
systemctl status <unit>
ss -lntp | grep ':5432'
sudo -u postgres psql -X -c 'SELECT now(), version();'
```

A running process does not prove clients can connect and authenticate.

---
zoom: 0.85
---

# Inside PGDATA

| Entry | Purpose |
|---|---|
| `PG_VERSION` | Major version |
| `base/`, `global/` | Database files and cluster-wide catalogs |
| `pg_wal/` | WAL segments |
| `pg_xact/`, `pg_multixact/` | Transaction status |
| `pg_tblspc/` | Tablespace links |
| `pg_replslot/`, `pg_logical/` | Replication and logical decoding |
| `*.conf` | Configuration, unless stored elsewhere |
| `postmaster.pid` | PID and lock file while running |

**Never** edit, rename or delete internal files by hand.

---

# Find the active paths

```sql
SHOW data_directory;
SHOW config_file;
SHOW hba_file;
SHOW ident_file;
SHOW log_directory;
```

- A config file found in PGDATA may **not** be the active one
- An empty `$PGDATA` in your shell does not mean the server has none
- Changing `.bashrc` does not move a running service
- Tablespaces live outside PGDATA; never move them by hand

---

# Choosing and moving PGDATA

<div class="grid grid-cols-2 gap-8">
<div>

## Choosing

- Reliability and latency
- Capacity and growth
- Mount dependencies at boot
- Backup design
- Encryption and monitoring

```bash
stat "$PGDATA"
namei -l "$PGDATA"
```

Typically `0700`. **Never** `chmod -R 777`.

</div>
<div>

## Moving

1. Take and verify a backup
2. Shut down cleanly
3. Copy, preserving ownership and permissions
4. Update service config and mounts
5. Validate startup and recovery

A live directory is not a simple file copy.

</div>
</div>

---
layout: section
---

# 7. Configuration files

---

# postgresql.conf

```ini
listen_addresses = 'localhost'
port = 5432
max_connections = 100

shared_buffers = '2GB'
work_mem = '16MB'              # per operation, not per server
maintenance_work_mem = '512MB'
effective_cache_size = '6GB'   # planner estimate, not allocated

wal_level = replica
max_wal_size = '4GB'
checkpoint_timeout = '15min'

logging_collector = on
log_min_duration_statement = 1000   # ms
log_checkpoints = on
log_lock_waits = on
```

Illustrative values only. Size from measurement.

---

# Includes and validation

```ini
include 'custom.conf'
include_if_exists 'optional.conf'
include_dir 'conf.d'
```

```sql
-- What is set, and from where?
SELECT name, setting, source, sourcefile, sourceline, pending_restart
FROM pg_settings
WHERE source <> 'default';

-- Parsing and apply errors
SELECT sourcefile, sourceline, name, setting, applied, error
FROM pg_file_settings
ORDER BY sourcefile, sourceline;
```

---

# Safe change workflow

1. Identify the active file and current value
2. Read the parameter documentation
3. Determine reload or restart
4. Record the existing value
5. Make **one** controlled change
6. Validate
7. Reload or restart
8. Verify the effective value
9. Monitor workload and logs
10. Record the change and rollback

---

# pg_hba.conf

```text
# TYPE   DATABASE    USER          ADDRESS          METHOD
local    all         postgres                       peer
host     appdb       app_user      10.20.30.0/24    scram-sha-256
hostssl  reporting   report_user   10.20.40.0/24    scram-sha-256
```

- Types include `local`, `host`, `hostssl`, `hostnossl`
- **First matching rule wins**; failure does not fall through
- Order from specific to general
- Use narrow ranges: `/32` is one IPv4 address
- `hostssl` needs TLS already configured; it does not enable it

---
zoom: 0.85
---

# Authentication methods

| Method | Summary |
|---|---|
| `scram-sha-256` | Preferred password method |
| `peer` | OS identity, local connections |
| `cert` | TLS client certificate |
| `ldap`, `gss`, `sspi`, `pam` | External authentication |
| `reject` | Explicitly refuse |
| `md5` | Legacy; deprecated in PostgreSQL 18 |
| `trust` | No verification: **dangerous** |

Never switch to `trust` as a production workaround.

---

# Inspect and reload HBA

```sql
SELECT line_number, type, database, user_name, address,
       auth_method, error
FROM pg_hba_file_rules
ORDER BY line_number;

SELECT pg_reload_conf();
```

## Common failures

- No matching rule, or an earlier rule shadows it
- Wrong database, user, source address or CIDR
- `hostssl` without working TLS
- Incompatible stored password format
- Reload forgotten

Check the server log, then test from a real client.

---

# pg_ident.conf

Maps external identities to PostgreSQL roles, used when an HBA rule names the map.

```text
# pg_ident.conf
# MAPNAME      SYSTEM-USERNAME   PG-USERNAME
dbadmin_map    postgres          postgres
dbadmin_map    linux_dba         postgres
```

```text
# pg_hba.conf
local   all   postgres   peer map=dbadmin_map
```

```sql
SELECT line_number, map_name, sys_name, pg_username, error
FROM pg_ident_file_mappings;
```

A mapping grants no privileges. Never map broad user groups to a superuser.

---
layout: section
---

# 8. Parameters, reload and restart

---

# High-impact parameter groups

| Group | Parameters |
|---|---|
| Connections | `listen_addresses`, `port`, `max_connections`, `password_encryption` |
| Memory | `shared_buffers`, `work_mem`, `maintenance_work_mem` |
| WAL | `wal_level`, `max_wal_size`, `archive_mode`, `max_wal_senders` |
| Planner | `random_page_cost`, `effective_io_concurrency`, `jit` |
| Logging | `log_destination`, `log_min_duration_statement`, `log_lock_waits` |
| Preload | `shared_preload_libraries` |

Before raising `max_connections`, check memory and consider **connection pooling**.

---
zoom: 0.85
---

# Parameter context

| `context` | Takes effect |
|---|---|
| `internal` | Cannot be set |
| `postmaster` | Server restart |
| `sighup` | Configuration reload |
| `backend` | New connections |
| `superuser` | Runtime, by privileged users |
| `user` | Runtime, any session |

```sql
SELECT name, setting, context, pending_restart
FROM pg_settings
WHERE pending_restart;
```

---

# Changing settings with SQL

```sql
-- Session
SET work_mem = '32MB';
RESET work_mem;

-- Database and role defaults (new sessions)
ALTER DATABASE appdb SET work_mem = '32MB';
ALTER ROLE app_user SET statement_timeout = '30s';

-- Server-wide, written to postgresql.auto.conf
ALTER SYSTEM SET log_min_duration_statement = '1000ms';
SELECT pg_reload_conf();

ALTER SYSTEM RESET log_min_duration_statement;
SELECT pg_reload_conf();
```

Keep one source of truth: do not mix automation with ad hoc `ALTER SYSTEM`.

---

# Reload vs restart

| Change | Action |
|---|---|
| `pg_hba.conf`, `pg_ident.conf` | Reload |
| `sighup` setting | Reload |
| `postmaster` setting | Restart |
| Binary upgrade | Upgrade procedure |

```bash
sudo systemctl reload <unit>
sudo systemctl restart <unit>
pg_ctl -D "$PGDATA" reload
journalctl -u <unit> -n 100 --no-pager
```

A successful reload request does not mean every setting was accepted.

---

# Stopping PostgreSQL

| Mode | Behavior |
|---|---|
| Smart | Waits for clients to disconnect |
| Fast | Disconnects clients, clean shutdown |
| Immediate | No clean shutdown; crash recovery on next start |

```bash
sudo systemctl stop <unit>
sudo -u postgres-src /opt/postgresql/<major>/bin/pg_ctl \
  -D /data/postgresql-source stop -m fast
```

**Before stopping production:** get approval, notify owners, check sessions and replication role, drain traffic, then verify and record.

---
layout: section
---

# 9. Networking

---

# Port and listen addresses

```ini
port = 5432                          # default

listen_addresses = 'localhost'       # loopback only
listen_addresses = '10.20.30.10'     # one interface
listen_addresses = '*'               # all interfaces
```

Pick **one** `listen_addresses` value; changing it needs a restart.

```bash
sudo ss -lntp | grep postgres
psql "host=db01.example.internal port=5432 dbname=appdb user=app_user sslmode=verify-full"
```

- `local` HBA rules apply to Unix sockets, not TCP
- Never put passwords in shell history

---

# Test in layers

```mermaid {scale: 0.62}
flowchart LR
  A[DNS] --> B[Route] --> C[TCP port] --> D[TLS] --> E[HBA] --> F[Password] --> G[Privileges]
```

```bash
getent hosts db01.example.internal
ip route get <database-ip>
nc -vz db01.example.internal 5432
psql "host=db01.example.internal dbname=appdb user=app_user"
```

## Security checklist

- Bind only required interfaces; firewall port 5432
- Narrow HBA ranges, SCRAM, TLS on untrusted networks
- No public exposure; monitor failed logins

---
layout: section
---

# 10. Multiple instances and versions

---

# Multiple instances

Use for separate workloads, major versions, maintenance windows or migration tests.

Each needs its own **data directory, port, config, logs, service and backups**.

```bash
sudo -u postgres-src /opt/postgresql/<major>/bin/initdb -D /data/pg/instance_a
sudo -u postgres-src /opt/postgresql/<major>/bin/initdb -D /data/pg/instance_b
# instance_a: port = 5432    instance_b: port = 5433
```

- Parent `/data/pg` must be writable by `postgres-src`
- Never point two instances at one data directory
- They share CPU, RAM and disk: this is **not** high availability

---

# Instance inventory

| Instance | Version | Port | Data directory | Purpose |
|---|---|---|---|---|
| dev | 17 | 5432 | `/data/pg/dev` | Development |
| test | 17 | 5433 | `/data/pg/test` | Testing |
| legacy | 16 | 5434 | `/data/pg/legacy` | Compatibility |

Confirm you are on the intended instance:

```sql
SELECT version();
SHOW data_directory;
SHOW port;
SELECT pg_postmaster_start_time();
```

---

# Major and minor releases

<div class="grid grid-cols-2 gap-8">
<div>

## Minor

- Bug and security fixes
- Normal package update
- Read release notes, back up, restart

</div>
<div>

## Major

- New features
- Needs a migration: `pg_upgrade`, dump/restore or logical replication
- Test extensions and drivers

</div>
</div>

```sql
SHOW server_version_num;
SELECT extname, extversion FROM pg_extension;
```

Upgrade before end of support: [postgresql.org/support/versioning](https://www.postgresql.org/support/versioning/)

---
layout: section
---

# 11. Validation and troubleshooting

---

# Validate before going live

```sql
SELECT version();
SELECT current_database(), current_user;
SHOW data_directory;   SHOW config_file;
SHOW port;             SHOW listen_addresses;
SHOW server_encoding;  SHOW data_checksums;
```

```bash
df -hT; df -i; findmnt; lsblk -f
```

- Approved clients connect; unauthorized sources are rejected
- TLS behaves as required
- Logs rotate and are retained
- Data, WAL and backup paths are monitored

---
zoom: 0.85
---

# Troubleshooting

| Symptom | Check |
|---|---|
| `psql: command not found` | Client package, `pg_config --bindir` |
| Service does not exist | `systemctl list-unit-files`, installed packages |
| Cluster not initialized | `pg_lsclusters`, setup utility, logs |
| Address already in use | `ss -lntp`; do not kill unknown processes |
| No `pg_hba.conf` entry | `pg_hba_file_rules`, order, client address |
| Password authentication failed | Role, HBA rule, password format, target port |
| Remote connection fails | Listener, firewall, DNS, HBA, TLS |
| Change has no effect | `source`, `sourcefile`, `pending_restart` |
| Wrong cluster | `SHOW data_directory; SHOW port;` |

---
layout: section
---

# 12. Labs and checklist

---
zoom: 0.9
---

# Hands-on labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Pre-installation check | 8 | `pg_hba.conf` |
| 2 | Distribution packages | 9 | `pg_ident.conf` |
| 3 | Selected major version | 10 | Service lifecycle |
| 4 | Source installation | 11 | Two instances and ports |
| 5 | Manual `initdb` | 12 | Version inventory |
| 6 | Directory structure | 13 | Troubleshooting |
| 7 | `postgresql.conf` | 14 | Acceptance test |

Use disposable VMs and record commands, output and changes.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

## Plan and install

- Supported OS and version approved
- Repository verified
- Capacity and layout documented
- Existing installs checked
- Ownership and permissions verified

</div>
<div>

## Configure and operate

- Active config files identified
- Listener, auth and TLS set
- Unauthorized access rejected
- Service survives reboot
- Logs, monitoring, alerting
- **Restore tested**

</div>
</div>

---
zoom: 0.82
---

# Quick reference

| Task | Command |
|---|---|
| Version | `SELECT version();` |
| Data directory | `SHOW data_directory;` |
| Config files | `SHOW config_file;` `SHOW hba_file;` |
| Pending restart | `pg_settings WHERE pending_restart` |
| HBA errors | `pg_hba_file_rules` |
| Reload | `SELECT pg_reload_conf();` |
| Uptime | `SELECT pg_postmaster_start_time();` |
| Clusters (Debian) | `pg_lsclusters` |
| Sockets | `ss -lntp` |

---

# What you must master

<div class="grid grid-cols-2 gap-8">
<div>

- Process architecture
- Instance vs cluster vs database
- Package installation
- Safe `initdb`
- Directory layout
- Active config discovery

</div>
<div>

- HBA rule order
- Reload vs restart
- Service and logs
- Network connectivity
- Instance isolation
- Versions and extensions

</div>
</div>

Suggested effort: **13–17 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 04

## SQL Fundamentals for DBAs

[PostgreSQL documentation](https://www.postgresql.org/docs/)
