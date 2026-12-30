---
marp: true
theme: default
paginate: true
size: 16:9
title: Linux Environment for PostgreSQL
description: Presentation-ready Linux administration foundations for PostgreSQL DBAs
style: |
  section {
    font-family: "Aptos", "Arial", sans-serif;
    color: #17324d;
    background: #ffffff;
    font-size: 23px;
    padding: 48px 62px;
  }
  h1, h2, h3 { color: #145b91; }
  h1 { font-size: 40px; }
  h2 { font-size: 31px; border-bottom: 2px solid #9bc9e8; padding-bottom: 8px; }
  h3 { font-size: 24px; }
  strong { color: #124d78; }
  code { color: #124d78; background: #eef6fb; }
  pre { background: #f5f9fc; border: 1.5px solid #9bc9e8; border-radius: 10px; padding: 12px 16px; font-size: 16px; }
  table { font-size: 17px; }
  th { background: #eaf4fb; color: #124d78; }
  blockquote { border-left: 4px solid #5aa6d1; background: #f5faff; padding: 8px 16px; }
  footer { color: #66839a; font-size: 12px; }
---

<!-- _class: lead -->
# Linux Environment for PostgreSQL

## Linux administration foundations for PostgreSQL DBAs

**Prepare · Operate · Secure · Troubleshoot**

Ubuntu Server 24.04 LTS / supported enterprise Linux

---

## Module objective

### Learning outcomes

A PostgreSQL server depends on Linux processes, memory, filesystems, storage, networking, permissions and services.

By the end, you can:

- Inventory OS, kernel, CPU, RAM and storage.
- Manage filesystems, users, groups and permissions.
- Inspect processes and manage services with systemd.
- Understand disks, filesystems, LVM, memory and swap.
- Diagnose IP, DNS, routes, ports, firewalls and SSH.
- Monitor resources and automate safe DBA tasks.

**Lab safety:** practise in a VM or disposable server. Storage, LVM, firewall and permission changes can cause data loss or remote lockout. Use an approved change plan and verified backup.

---

## How this module fits a PostgreSQL DBA

```mermaid
flowchart TD
 A[Linux host] --> B[CPU & processes]
 A --> C[RAM & swap]
 A --> D[Disks & filesystems]
 A --> E[Network & firewall]
 A --> F[Users & permissions]
 B --> G[PostgreSQL availability and performance]
 C --> G
 D --> G
 E --> G
 F --> G
```

**Core idea:** when PostgreSQL is slow or unavailable, investigate the operating system as well as the database.

<!-- _class: lead -->
# 1. Linux Server Fundamentals

**PostgreSQL Linux administration**

---

## 1.1 What is Linux?

Linux is an operating-system kernel. A Linux distribution combines the kernel with system libraries, utilities, package management, service management and other software to provide a usable operating system.

Common server distributions include:

| Distribution | Family | Typical use |
|---|---|---|
| Ubuntu Server | Debian | General-purpose servers, cloud and databases |
| Debian | Debian | Stable server infrastructure |
| RHEL | Red Hat | Enterprise workloads |
| Rocky Linux | RHEL-compatible | Enterprise-style Linux servers |
| AlmaLinux | RHEL-compatible | Enterprise-style Linux servers |
| SUSE Linux Enterprise Server | SUSE | Enterprise infrastructure |

Choose a distribution based on PostgreSQL support, organizational standards, lifecycle, security policy, operational skills and vendor requirements.

## 1.2 Kernel and user space

The kernel manages CPU scheduling, memory, devices, filesystems, networking and system calls. User-space programs include shells, database servers, monitoring agents and administration tools.

A simplified view:

```text
Applications
  ├── PostgreSQL
  ├── SSH server
  ├── Monitoring agents
  └── Administration utilities
          |
System libraries and system calls
          |
Linux kernel
  ├── Process scheduler
  ├── Memory management
  ├── Network stack
  ├── Filesystems
  └── Device drivers
          |
Physical or virtual hardware
  ├── CPU
  ├── RAM
  ├── Disks / SSDs
  └── Network interfaces
```

PostgreSQL uses normal Linux processes, shared memory, file I/O and network sockets. Understanding these layers helps separate database-level problems from operating-system problems.

---

## 1.3 Inspect the operating system

```bash
cat /etc/os-release
uname -a
uname -r
hostnamectl
uptime
```

Useful information:

- `/etc/os-release`: distribution name and release.
- `uname -r`: running kernel version.
- `hostnamectl`: hostname, OS and machine information.
- `uptime`: uptime and load averages.

Inspect CPU:

```bash
lscpu
nproc
grep -c '^processor' /proc/cpuinfo
```

Inspect memory:

```bash
free -h
cat /proc/meminfo
```

Inspect block devices:

```bash
lsblk
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS,MODEL
```

## 1.4 Package management

Ubuntu/Debian:

```bash
sudo apt update
sudo apt upgrade
sudo apt install htop sysstat iotop-c lsof curl wget jq
apt list --installed
apt show postgresql
```

RHEL-family systems:

```bash
sudo dnf check-update
sudo dnf install htop sysstat iotop lsof curl wget jq
rpm -qa | sort
dnf info postgresql-server
```

Understand the distinction between updating package metadata, upgrading packages and installing a package. In production, review pending updates and maintenance windows before upgrading database hosts.

## 1.5 Hostname and time

```bash
hostname
hostname -f
timedatectl
date
```

Time synchronization is important for logs, certificates, replication diagnostics and incident timelines.

Use the organization's approved time synchronization service. On Ubuntu, `systemd-timesyncd` may be used; some environments use Chrony.

```bash
timedatectl status
chronyc tracking       # when chrony is installed
chronyc sources -v     # when chrony is installed
```

Avoid manually changing production system time without understanding the impact on running services.

---

## 1.6 Load average

```bash
uptime
cat /proc/loadavg
```

Load average is not a CPU percentage. It represents the average number of tasks that are runnable or in uninterruptible sleep over the reported intervals. Interpret it with CPU count, CPU utilization, I/O wait and process state.

For example, a high load average on a 32-vCPU server does not automatically mean the CPU is saturated. Many tasks may be waiting for storage.

## 1.7 PostgreSQL relevance

Before installing PostgreSQL, record:

- Distribution and release.
- Kernel version.
- CPU count and architecture.
- RAM and swap.
- Storage devices and filesystem layout.
- Hostname and DNS resolution.
- Time synchronization status.
- Available package repositories.
- Security baseline and maintenance policy.

**Operational practice:** Keep a baseline inventory for every database server. Repeat the inventory after major hardware, kernel or OS changes.

---

---

<!-- _class: lead -->
# 2. Linux Filesystem and Directory Structure

**PostgreSQL Linux administration**

---

## 2.1 Filesystem hierarchy

Linux uses a single directory tree beginning at `/`.

| Directory | Purpose | PostgreSQL relevance |
|---|---|---|
| `/` | Root of filesystem hierarchy | Base operating system |
| `/etc` | System configuration | Service and PostgreSQL configuration |
| `/var` | Variable data | Logs, queues and service state |
| `/var/log` | Log files | PostgreSQL and system logs |
| `/var/lib` | Persistent application state | Common PostgreSQL data location |
| `/usr` | Installed programs and shared data | PostgreSQL binaries and libraries |
| `/home` | User home directories | Administrator accounts |
| `/root` | Root user's home | Root-only administration |
| `/tmp` | Temporary files | Temporary application data |
| `/run` | Runtime state | PID files and sockets |
| `/dev` | Device files | Disks and virtual devices |
| `/proc` | Process and kernel information | Process and system inspection |
| `/sys` | Kernel/device information | Hardware and kernel inspection |
| `/mnt` | Temporary mount points | Manual storage mounts |
| `/media` | Removable media mounts | Usually not database storage |

A directory name does not guarantee that it is on a separate filesystem. Use `findmnt`, `df` and `lsblk` to understand the actual layout.

## 2.2 Navigation and file inspection

```bash
pwd
ls -lah
cd /etc
cd -
find /etc -maxdepth 2 -type f
stat /etc/hosts
file /etc/hosts
du -sh /var/log
```

Useful commands:

- `pwd`: current directory.
- `ls -lah`: detailed listing, including hidden entries.
- `find`: search for files and directories.
- `stat`: metadata, ownership, timestamps and inode information.
- `file`: identify file type.
- `du`: estimate directory/file space usage.

---

## 2.3 Absolute and relative paths

An absolute path begins at `/`, for example:

```text
/var/lib/postgresql/17/main
```

A relative path is interpreted from the current directory:

```text
./backup
../config
```

Use absolute paths in production scripts and service configurations when practical. They reduce ambiguity about the working directory.

## 2.4 PostgreSQL filesystem locations

The exact locations depend on distribution, package source, major version and configuration.

Common Debian/Ubuntu package layout:

```text
/etc/postgresql/<major>/main/       Configuration
/var/lib/postgresql/<major>/main/   Data directory
/var/log/postgresql/                Common log directory
/usr/lib/postgresql/<major>/bin/    Versioned binaries
```

A source build or a custom deployment may use a different layout.

Discover the actual configuration from PostgreSQL:

```sql
SHOW data_directory;
SHOW config_file;
SHOW hba_file;
SHOW ident_file;
SHOW log_directory;
```

From the shell, once PostgreSQL is running:

```bash
sudo -u postgres psql -Atc 'SHOW data_directory;'
sudo -u postgres psql -Atc 'SHOW config_file;'
```

Do not assume that `/var/lib/postgresql` is always the active data directory.

## 2.5 Filesystem capacity and inode capacity

```bash
df -h
df -i
du -xhd1 /var 2>/dev/null | sort -h
```

- `df -h` reports filesystem capacity and free space.
- `df -i` reports inode usage.
- `du` estimates space consumed by files and directories.

A filesystem can run out of inodes while still showing free bytes. This can prevent creation of new files, including logs and temporary files.

---

## 2.6 Mount discovery

```bash
findmnt
findmnt /
findmnt /var
mount
cat /etc/fstab
```

`/etc/fstab` describes persistent mounts. A bad entry can affect boot or leave a required data filesystem unavailable. Validate changes carefully.

For a planned PostgreSQL data mount:

1. Identify the block device and filesystem.
2. Confirm the filesystem UUID.
3. Create the mount point.
4. Add a reviewed `/etc/fstab` entry.
5. Test with `mount -a` during a controlled change.
6. Verify the mount with `findmnt`.
7. Confirm ownership and permissions before starting PostgreSQL.

Example UUID discovery:

```bash
sudo blkid
```

Do not format a device simply because it appears unused. Confirm its identity and contents first.

## 2.7 File links

```bash
ln -s /data/postgres /var/lib/postgresql/custom-data
readlink -f /var/lib/postgresql/custom-data
```

Symbolic links point to another path. Hard links refer to the same inode and are constrained by filesystem boundaries and file type. Be cautious when using links for database directories: service startup, backup, mount ordering and security controls must all be considered.

## 2.8 PostgreSQL operational layout

A production design may separate:

- Operating-system files.
- PostgreSQL data.
- WAL storage, where a separate location is justified.
- Backup staging.
- Logs, if the logging design requires separate storage.

Separation is a design decision, not an automatic performance improvement. It must account for failure domains, durability, latency, capacity, monitoring and recovery procedures.

---

---

<!-- _class: lead -->
# 3. User and Group Management

**PostgreSQL Linux administration**

---

## 3.1 Linux identity model

Linux processes run with a user ID (UID) and group IDs (GIDs). File access checks use these identities and permission bits, with additional controls such as ACLs and security modules.

Inspect identity:

```bash
whoami
id
getent passwd postgres
getent group postgres
```

## 3.2 Users and groups

Create a group:

```bash
sudo groupadd dbadmins
```

Create a named administrator:

```bash
sudo adduser dbadmin
```

Add the user to a supplementary group:

```bash
sudo usermod -aG dbadmins dbadmin
id dbadmin
```

The `-a` option is important with `-G`; without append mode, existing supplementary group memberships may be replaced.

RHEL-family alternative for user creation:

```bash
sudo useradd -m -s /bin/bash dbadmin
sudo passwd dbadmin
```

## 3.3 Service accounts

Database services should run under dedicated, non-interactive service identities rather than a personal administrator account.

Inspect the PostgreSQL service account:

```bash
getent passwd postgres
id postgres
```

A package installation normally creates the `postgres` account. Do not create a conflicting account before checking the package's expected setup.

For a custom service account:

```bash
sudo useradd --system \
  --home-dir /var/lib/myservice \
  --create-home \
  --shell /usr/sbin/nologin \
  myservice
```

The correct no-login shell path can differ by distribution.

## 3.4 Switching identity

```bash
sudo -iu postgres
whoami
pwd
exit
```

Run a single command as the PostgreSQL service account:

```bash
sudo -u postgres psql
sudo -u postgres pg_ctl --version
```

Use `sudo -u postgres` rather than logging in as root and changing ownership indiscriminately.

---

## 3.5 Password and account status

```bash
sudo passwd dbadmin
sudo passwd -l dbadmin
sudo passwd -u dbadmin
sudo chage -l dbadmin
```

Locking a password does not necessarily disable every authentication route, such as SSH keys. Account deactivation must consider all enabled authentication methods.

## 3.6 Sudo policy

Inspect sudo access:

```bash
sudo -l -U dbadmin
```

Edit policy safely:

```bash
sudo visudo
```

Prefer a dedicated file under `/etc/sudoers.d/` for scoped administrative privileges. Use `visudo` to validate syntax. Avoid granting unrestricted sudo when a narrower command set is sufficient.

## 3.7 PostgreSQL role versus Linux user

These are different identity systems:

- Linux user `postgres`: operating-system account used to run PostgreSQL processes and access files.
- PostgreSQL role `postgres`: database role used to authenticate and authorize database operations.

A Linux account is not automatically a database role, and a PostgreSQL role is not automatically a Linux account. Local peer authentication may map operating-system identities to database identities according to PostgreSQL configuration.

---

---

<!-- _class: lead -->
# 4. File Permissions and Ownership

**PostgreSQL Linux administration**

---

## 4.1 Permission model

Each file has permissions for:

- Owner (user).
- Group.
- Others.

The basic permissions are:

| Permission | File meaning | Directory meaning |
|---|---|---|
| `r` | Read file contents | List directory entries |
| `w` | Modify file contents | Create, delete or rename entries, subject to other checks |
| `x` | Execute file | Traverse/search directory |

Inspect:

```bash
ls -l /etc/hosts
stat /etc/hosts
```

Example:

```text
-rw-r----- 1 postgres postgres 1234 Dec 20 10:00 postgresql.conf
```

## 4.2 Numeric permissions

| Mode | Meaning |
|---|---|
| `600` | Owner read/write |
| `640` | Owner read/write; group read |
| `644` | Owner read/write; others read |
| `700` | Owner full access |
| `750` | Owner full access; group read/execute |
| `755` | Owner full access; others read/execute |
| `770` | Owner and group full access |
| `775` | Owner and group full access; others read/execute |

Examples:

```bash
chmod 600 private.conf
chmod 640 shared.conf
chmod 750 admin-script.sh
chmod u+x admin-script.sh
chmod g-w shared-directory
```

## 4.3 Ownership

```bash
sudo chown postgres:postgres /path/to/file
sudo chown -R postgres:postgres /path/to/directory
sudo chgrp dbadmins /path/to/file
```

Recursive ownership changes can affect many files. Before using `-R`, inspect the target path and confirm that every file should receive the same ownership.

---

## 4.4 Default permissions and umask

```bash
umask
umask 027
```

`umask` removes permissions from the defaults used when new files and directories are created. It does not directly change existing file permissions.

A typical restrictive service umask may be appropriate for database-related files, but the effective value should be verified in the service environment and distribution packaging.

## 4.5 Special permission bits

- SUID: executable runs with the file owner's effective identity.
- SGID: executable runs with the file group's effective identity; on directories, new entries commonly inherit the directory group.
- Sticky bit: on shared directories, users generally cannot delete other users' entries.

Examples:

```bash
chmod 2770 shared-directory
chmod 1777 shared-temp-directory
```

Do not set SUID or SGID casually. Incorrect use can create security vulnerabilities.

## 4.6 ACLs

Access Control Lists provide more granular permissions.

```bash
getfacl /data
sudo setfacl -m u:dbadmin:rx /data
sudo setfacl -m g:dbadmins:rwx /data
```

Remove an ACL entry:

```bash
sudo setfacl -x u:dbadmin /data
```

Inspect the ACL after changes:

```bash
getfacl /data
```

ACL masks can limit the effective permissions of named users and groups. Read the complete ACL output rather than assuming the requested entry is fully effective.

---

## 4.7 PostgreSQL permissions

The PostgreSQL service account must be able to traverse parent directories and read/write the active data directory as required.

Common operational checks:

```bash
namei -l /var/lib/postgresql
sudo -u postgres test -r /path/to/config && echo readable
sudo -u postgres test -w /path/to/data && echo writable
```

Never use broad permissions such as `chmod -R 777` on a PostgreSQL data directory. PostgreSQL expects secure ownership and permissions and may refuse to start if its data directory is too permissive.

Follow the requirements of the exact PostgreSQL release and package. Do not repair permission errors by recursively changing an entire filesystem.

---

---

<!-- _class: lead -->
# 5. Process Management

**PostgreSQL Linux administration**

---

## 5.1 What is a process?

A process is a running program instance with a process ID (PID), credentials, memory mappings, open file descriptors and execution state.

PostgreSQL uses multiple processes. Depending on the release and configuration, these include the main server process, background workers, checkpointer, WAL writer, autovacuum workers, background writer and client backends.

## 5.2 Process inspection

```bash
ps aux
ps -ef
ps -u postgres -f
pgrep -a postgres
pstree -ap
```

Useful commands:

```bash
top
htop
```

`top` and `htop` provide live process and resource information. Interpret CPU and memory columns carefully; shared memory can appear in multiple PostgreSQL processes.

## 5.3 Process states and signals

Common states include:

- Running or runnable.
- Sleeping.
- Uninterruptible sleep, often associated with I/O waits.
- Stopped.
- Zombie.

Inspect a process:

```bash
ps -o pid,ppid,user,stat,%cpu,%mem,etime,cmd -p <PID>
```

Signals:

```bash
kill -TERM <PID>
kill -HUP <PID>
kill -KILL <PID>
```

Use the least disruptive signal that achieves the intended result. `SIGKILL` cannot be handled by the process and should be a last resort. It does not allow an application to perform graceful cleanup.

## 5.4 Process resource inspection

```bash
ps -eo pid,ppid,user,%cpu,%mem,rss,vsz,stat,cmd --sort=-%cpu | head
ps -eo pid,ppid,user,%cpu,%mem,rss,vsz,stat,cmd --sort=-%mem | head
```

Open files:

```bash
sudo lsof -p <PID>
sudo lsof -u postgres
```

Open network sockets:

```bash
sudo ss -lntp
sudo ss -ntp
```

---

## 5.5 PostgreSQL process inspection

```bash
pgrep -a postgres
ps -u postgres -o pid,ppid,stat,%cpu,%mem,etime,cmd
```

From SQL:

```sql
SELECT pid, usename, application_name, client_addr,
       state, wait_event_type, wait_event, query
FROM pg_stat_activity
ORDER BY backend_start;
```

Correlate Linux PIDs with PostgreSQL sessions:

```sql
SELECT pid, usename, datname, state, wait_event_type, wait_event
FROM pg_stat_activity
WHERE pid = 12345;
```

A high-CPU process is not automatically a bad query. Correlate process metrics with SQL activity, wait events, query plans and system metrics.

## 5.6 Process limits

Inspect limits for the current shell:

```bash
ulimit -a
ulimit -n
```

Inspect a running process:

```bash
cat /proc/<PID>/limits
```

Limits may be controlled by systemd, PAM, shell configuration and service-specific settings. Changing a shell's `ulimit` does not necessarily change the limits of a systemd-managed PostgreSQL service.

## 5.7 Safe process troubleshooting sequence

1. Identify the PID and executable.
2. Confirm the owning user and parent process.
3. Inspect CPU, memory, state and elapsed time.
4. Check open files and network sockets if relevant.
5. Review service logs.
6. Correlate with PostgreSQL statistics.
7. Choose a controlled remediation.
8. Verify application and database health afterward.

---

---

<!-- _class: lead -->
# 6. Systemd and Service Management

**PostgreSQL Linux administration**

---

## 6.1 What is systemd?

Systemd is a common Linux init and service manager. It starts services during boot, supervises processes and provides dependency, restart and logging integration.

A unit can describe a service, mount, socket, timer, target or other system resource.

## 6.2 Service commands

```bash
systemctl status ssh
sudo systemctl start ssh
sudo systemctl stop ssh
sudo systemctl restart ssh
sudo systemctl reload ssh
sudo systemctl enable ssh
sudo systemctl disable ssh
sudo systemctl is-enabled ssh
```

Service names vary by distribution. For example, the SSH server service may be `ssh` on Ubuntu and `sshd` on RHEL-family systems.

## 6.3 PostgreSQL service discovery

```bash
systemctl list-units --type=service | grep -i postgres
systemctl list-unit-files | grep -i postgres
```

On Debian/Ubuntu systems with multiple PostgreSQL clusters:

```bash
pg_lsclusters
sudo pg_ctlcluster <major> <cluster> status
```

A service may be named differently depending on package and installation method. Discover the actual unit rather than assuming a name.

## 6.4 Inspect a unit

```bash
systemctl cat postgresql
systemctl show postgresql
systemctl show postgresql -p ExecStart -p User -p Group
```

For a specific cluster unit, use its actual name.

## 6.5 Logs with journalctl

```bash
journalctl -u ssh
journalctl -u postgresql
journalctl -u postgresql --since "1 hour ago"
journalctl -u postgresql -f
journalctl -p warning..alert
journalctl -b
```

PostgreSQL may log to files, journald or both, depending on configuration. Check:

```sql
SHOW logging_collector;
SHOW log_destination;
SHOW log_directory;
SHOW log_filename;
```

---

## 6.6 Service startup troubleshooting

When PostgreSQL fails to start:

1. Check the unit status.
2. Read the recent journal entries.
3. Confirm the data filesystem is mounted.
4. Confirm the configured data directory exists.
5. Check ownership and permissions.
6. Check whether the configured port is already in use.
7. Validate configuration changes.
8. Check disk space and inode availability.
9. Review PostgreSQL's own log.
10. Correct the root cause and start the service through the supported service manager.

Commands:

```bash
systemctl status postgresql --no-pager
journalctl -u postgresql -n 100 --no-pager
df -h
df -i
ss -lntp
```

Do not repeatedly restart a failing database without investigating the error.

## 6.7 Unit overrides

Systemd drop-in overrides can customize a unit without editing a vendor unit file:

```bash
sudo systemctl edit postgresql
```

After a change:

```bash
sudo systemctl daemon-reload
sudo systemctl cat postgresql
```

Use the actual PostgreSQL unit and documented service settings. Do not override the service's execution command unless the operational requirement is understood.

## 6.8 PostgreSQL reload versus restart

A PostgreSQL configuration reload asks the server to reread settings that support reload. Some parameters require a restart.

From SQL:

```sql
SELECT pg_reload_conf();
```

Inspect whether a setting requires restart:

```sql
SELECT name, setting, context, pending_restart
FROM pg_settings
WHERE pending_restart;
```

Use a restart only when required and after considering connection impact and HA procedures.

---

---

<!-- _class: lead -->
# 7. Disk and Filesystem Management

**PostgreSQL Linux administration**

---

## 7.1 Block storage concepts

Understand the storage stack:

```text
Physical disk / virtual disk
          |
Partition table (optional)
          |
Partition or whole-disk device
          |
LVM / RAID / multipath (optional)
          |
Filesystem
          |
Mount point
          |
Directories and files
```

Virtual machines may expose virtual disks backed by SAN, NAS, cloud block storage or local SSDs. Linux sees a block device, but performance and durability depend on the underlying storage architecture too.

## 7.2 Identify devices

```bash
lsblk -o NAME,MAJ:MIN,SIZE,TYPE,FSTYPE,MOUNTPOINTS,MODEL
sudo fdisk -l
sudo blkid
```

Do not assume `/dev/sdb` is a particular disk across reboots or hosts. Use stable identifiers such as filesystem UUIDs or carefully managed device paths.

## 7.3 Filesystem types

Common Linux filesystems include:

- ext4: general-purpose journaling filesystem.
- XFS: widely used for large filesystems and enterprise workloads.
- Btrfs: copy-on-write filesystem with snapshots and other features.
- ZFS: advanced storage system, generally installed separately on Linux.

Choose based on distribution support, operational expertise, workload, backup strategy and recovery requirements. PostgreSQL performance depends on the entire I/O path, not just filesystem brand.

## 7.4 Capacity and mount checks

```bash
df -hT
df -i
findmnt
lsblk -f
```

Inspect directory use:

```bash
sudo du -xhd1 /var/lib 2>/dev/null | sort -h
sudo du -xhd1 /var/log 2>/dev/null | sort -h
```

The `-x` option keeps `du` on one filesystem, which helps avoid mixing usage from mounted filesystems.

---

## 7.5 Disk health

Tools depend on device type and environment:

```bash
sudo smartctl -a /dev/sdX
sudo nvme smart-log /dev/nvme0
```

Install `smartmontools` for `smartctl`; install the NVMe command-line package for `nvme`. Some virtual disks and SAN devices do not expose useful SMART data to the guest.

Use storage-provider monitoring and hardware management tools where guest-level health data is unavailable.

## 7.6 I/O inspection

```bash
iostat -xz 1
iotop
vmstat 1
```

`iostat -xz` helps inspect device throughput, latency-related metrics and utilization. Interpret metrics according to the device and kernel; a single utilization number is not a universal measure of storage saturation.

## 7.7 Mount a filesystem: controlled example

The following is a workflow, not a command sequence to execute blindly.

1. Identify the correct unused device.
2. Confirm it contains no required data.
3. Obtain approval and a backup or recovery plan.
4. Create a partition if the design requires one.
5. Create the filesystem on the confirmed target.
6. Create the mount directory.
7. Mount it.
8. Configure `/etc/fstab` using a stable identifier.
9. Test the mount configuration.
10. Apply ownership and access controls.
11. Verify application behavior.

Example commands after the device and target have been independently confirmed:

```bash
sudo mkfs.ext4 /dev/<confirmed-device>
sudo mkdir -p /data/postgresql
sudo mount /dev/<confirmed-device> /data/postgresql
sudo blkid /dev/<confirmed-device>
findmnt /data/postgresql
```

**Warning:** `mkfs` destroys existing filesystem data on the selected target. Never copy a placeholder device name into a production command.

---

## 7.8 PostgreSQL storage planning

Estimate capacity for:

- Base data and indexes.
- WAL generation and retention.
- Temporary files and sort/hash spill.
- Logs.
- Backups and backup staging.
- Replication slots and retained WAL.
- Growth and maintenance headroom.

Monitor both free space and inode usage. Set alerts before filesystems reach critical capacity. A full WAL filesystem or data filesystem can stop database writes and cause an outage.

## 7.9 Filesystem and database recovery

Do not run filesystem repair tools against a mounted, active filesystem unless the tool explicitly supports that operation. Follow filesystem-specific recovery guidance and use a maintenance window. After storage errors, validate database consistency and recoverability using PostgreSQL-supported procedures and backups.

---

---

<!-- _class: lead -->
# 8. LVM Fundamentals

**PostgreSQL Linux administration**

---

## 8.1 What is LVM?

Logical Volume Manager provides a flexible storage layer between block devices and filesystems.

Core components:

- Physical Volume (PV): a disk or partition initialized for LVM.
- Volume Group (VG): a storage pool made from one or more PVs.
- Logical Volume (LV): a virtual block device allocated from a VG.
- Filesystem: created on an LV and mounted into the directory tree.

```text
/dev/sdb1       /dev/sdc1
    |               |
   PV              PV
      \             /
       Volume Group: vgdata
              |
       Logical Volume: lvpg
              |
           ext4 / XFS
              |
       /var/lib/postgresql
```

## 8.2 Inspect LVM

```bash
sudo pvs
sudo vgs
sudo lvs
sudo pvdisplay
sudo vgdisplay
sudo lvdisplay
```

Check the filesystem and mount point too:

```bash
lsblk -f
findmnt
df -hT
```

## 8.3 LVM lifecycle concepts

A typical lifecycle is:

1. Identify and verify the storage device.
2. Initialize it as a PV.
3. Create or extend a VG.
4. Create or extend an LV.
5. Create a filesystem if it is a new LV.
6. Mount it.
7. Configure persistent mounting.
8. Verify ownership, permissions and monitoring.

Example syntax (use only after confirming the exact target device):

```bash
sudo pvcreate /dev/<confirmed-device>
sudo vgcreate vgdata /dev/<confirmed-device>
sudo lvcreate -L 100G -n lvpg vgdata
```

These commands change storage metadata. Never run them against a device that may contain existing data.

---

## 8.4 Extending a logical volume

First inspect available space:

```bash
sudo vgs
sudo lvs
df -hT
```

An illustrative extension:

```bash
sudo lvextend -L +50G /dev/vgdata/lvpg
```

Then grow the filesystem using the correct filesystem-specific tool.

For ext4:

```bash
sudo resize2fs /dev/vgdata/lvpg
```

For XFS, grow the mounted filesystem by mount point:

```bash
sudo xfs_growfs /var/lib/postgresql
```

Some environments support combining LV and filesystem growth with `lvextend -r`. Confirm tool support and the filesystem before relying on it.

## 8.5 Growing a VG

When adding a new disk:

```bash
sudo pvcreate /dev/<confirmed-new-device>
sudo vgextend vgdata /dev/<confirmed-new-device>
sudo vgs
```

The VG gains capacity. The LV and filesystem do not automatically grow unless you explicitly extend them.

## 8.6 LVM snapshots

LVM snapshots are block-level mechanisms with their own capacity and lifecycle considerations. They are not a substitute for PostgreSQL-aware backups. Snapshot consistency, write activity, snapshot capacity and recovery procedures must be planned.

For database backups, use PostgreSQL-supported logical or physical backup methods and validate restores.

## 8.7 LVM operational cautions

- Keep a record of PV, VG, LV and filesystem relationships.
- Monitor free extents in each VG.
- Understand thin provisioning and data/metadata pool exhaustion if using thin LVs.
- Do not remove a PV until its extents have been safely migrated or removed.
- Do not assume that an LV expansion also expands the filesystem.
- Maintain tested backups before storage changes.

---

---

<!-- _class: lead -->
# 9. Memory and Swap Management

**PostgreSQL Linux administration**

---

## 9.1 Linux memory concepts

Linux uses RAM for process memory and filesystem cache. Memory shown as used by the OS is not necessarily unavailable to applications; reclaimable cache can be released when needed.

Inspect memory:

```bash
free -h
cat /proc/meminfo
vmstat 1
```

Important `free` fields:

- `total`: total recognized RAM.
- `used`: memory currently used, according to the tool's accounting.
- `free`: completely unused memory.
- `buff/cache`: buffers and cache.
- `available`: estimate of memory available for new workloads without swapping.

Use `available` as a more useful quick indicator than `free` alone.

## 9.2 Process memory

```bash
ps aux --sort=-%mem | head
top
htop
```

Inspect a process:

```bash
grep -E 'VmPeak|VmSize|VmRSS|VmSwap' /proc/<PID>/status
```

RSS is resident memory. Virtual size is address space, not necessarily physical RAM consumption.

PostgreSQL uses shared memory and per-backend memory. Adding RSS values across PostgreSQL processes can double-count shared pages.

---

## 9.3 PostgreSQL memory settings

Important settings include:

| Setting | Purpose |
|---|---|
| `shared_buffers` | PostgreSQL shared buffer cache |
| `work_mem` | Memory budget for individual query operations |
| `maintenance_work_mem` | Memory for maintenance operations |
| `autovacuum_work_mem` | Memory budget for autovacuum workers when configured |
| `effective_cache_size` | Planner estimate of cache available to a query; not an allocation |
| `max_connections` | Maximum configured concurrent connections |

Inspect settings:

```sql
SHOW shared_buffers;
SHOW work_mem;
SHOW maintenance_work_mem;
SHOW effective_cache_size;
SHOW max_connections;
```

`work_mem` can be used by multiple operations in a query and by many concurrent sessions. A large global value can cause memory pressure. Tune based on workload, concurrency and observed behavior.

## 9.4 Swap

Swap provides a backing area for memory pages that are not currently resident in RAM. It is not a replacement for sufficient physical memory and does not make memory-intensive workloads fast.

Inspect swap:

```bash
swapon --show
free -h
cat /proc/swaps
```

Create a swap file only when permitted by the operating system and infrastructure policy. Example for a lab host:

```bash
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
swapon --show
```

Persistent activation requires a carefully reviewed `/etc/fstab` entry. Confirm filesystem support and security requirements.

---

## 9.5 Swappiness

```bash
sysctl vm.swappiness
```

Temporary change:

```bash
sudo sysctl -w vm.swappiness=10
```

Persistent configuration can be placed in a file under `/etc/sysctl.d/`, then loaded with `sysctl --system`.

A low swappiness value does not disable swap and is not a universal PostgreSQL tuning recommendation. Measure memory pressure and understand kernel behavior before changing it.

## 9.6 OOM killer

When Linux cannot satisfy memory demand, the kernel may invoke the out-of-memory killer.

Inspect logs:

```bash
journalctl -k | grep -i -E 'oom|out of memory|killed process'
dmesg -T | grep -i -E 'oom|out of memory|killed process'
```

An OOM event can terminate PostgreSQL or another important service. Investigate workload concurrency, memory settings, cgroup limits, other processes and available RAM.

## 9.7 PostgreSQL memory troubleshooting workflow

1. Check `free -h` and `/proc/meminfo`.
2. Check swap activity and `vmstat`.
3. Identify top memory-consuming processes.
4. Inspect PostgreSQL connection count and workload.
5. Review `work_mem`, `shared_buffers` and maintenance settings.
6. Check service/container/cgroup memory limits.
7. Review kernel OOM messages.
8. Apply a measured change and monitor the result.

---

---

<!-- _class: lead -->
# 10. Linux Networking Fundamentals

**PostgreSQL Linux administration**

---

## 10.1 Network concepts

Understand:

- IP address and subnet.
- Default gateway.
- Routing table.
- DNS resolution.
- TCP and UDP.
- Listening and established sockets.
- Ports and firewalls.
- Loopback and private address ranges.

PostgreSQL commonly accepts client connections over TCP port `5432`, unless configured otherwise.

## 10.2 Interface and address inspection

```bash
ip link
ip addr
ip -br addr
ip -s link
```

Older `ifconfig` may be available through `net-tools`, but `ip` is the modern standard.

## 10.3 Routing

```bash
ip route
ip route get 8.8.8.8
```

The default route determines where traffic to destinations outside known local routes is sent.

## 10.4 DNS

```bash
hostname
hostname -f
getent hosts example.com
resolvectl status
```

`resolvectl` is available on systems using systemd-resolved. Other distributions may use different resolver tooling.

PostgreSQL client connectivity can fail because of DNS, routing, firewall or listener configuration even when the database process is running.

## 10.5 TCP port inspection

```bash
sudo ss -lntp
sudo ss -ntp
sudo lsof -iTCP -sTCP:LISTEN -P -n
```

Check PostgreSQL port:

```bash
sudo ss -lntp | grep ':5432'
```

Test a remote port:

```bash
nc -vz <database-host> 5432
```

A successful TCP connection does not prove PostgreSQL authentication or SQL execution will succeed.

---

## 10.6 PostgreSQL network settings

```sql
SHOW listen_addresses;
SHOW port;
SHOW max_connections;
```

The `listen_addresses` setting controls which interfaces PostgreSQL listens on. The `pg_hba.conf` file controls client authentication rules after network traffic reaches PostgreSQL.

A secure deployment should not expose PostgreSQL to every network by default. Restrict listeners and network access to the required application, administration and replication networks.

## 10.7 Network troubleshooting sequence

1. Resolve the hostname.
2. Check local interface and IP.
3. Check route to the destination.
4. Check listener on the database server.
5. Check host and network firewalls.
6. Test TCP connectivity.
7. Inspect PostgreSQL logs and `pg_hba.conf`.
8. Test authentication and query execution.

Useful commands:

```bash
getent hosts <database-host>
ip route get <database-ip>
nc -vz <database-host> 5432
psql "host=<database-host> port=5432 dbname=<database> user=<user> sslmode=verify-full"
```

Use the organization's trusted CA and correct certificate hostname when using `verify-full`.

---

---

<!-- _class: lead -->
# 11. Firewall Configuration

**PostgreSQL Linux administration**

---

## 11.1 Firewall purpose

A host firewall controls inbound and outbound network traffic. It is one layer of defense; it does not replace PostgreSQL authentication, TLS, network segmentation or operating-system hardening.

Before changing a remote firewall, ensure you have console access or a tested recovery route. Keep the current SSH session open while validating a new connection.

## 11.2 UFW on Ubuntu

Check status:

```bash
sudo ufw status verbose
```

Allow SSH before enabling UFW on a remote host:

```bash
sudo ufw allow OpenSSH
```

Allow PostgreSQL only from an approved application subnet:

```bash
sudo ufw allow from 10.20.30.0/24 to any port 5432 proto tcp
```

Enable:

```bash
sudo ufw enable
sudo ufw status numbered
```

Delete a rule by number after verifying the displayed rule list:

```bash
sudo ufw delete <rule-number>
```

Do not open port 5432 to `Anywhere` unless there is a specific, reviewed requirement and compensating controls.

## 11.3 firewalld on RHEL-family systems

Inspect:

```bash
sudo firewall-cmd --state
sudo firewall-cmd --get-active-zones
sudo firewall-cmd --list-all
```

A broad service rule may allow traffic from the entire zone. For PostgreSQL, prefer a source-restricted rule or an upstream network policy.

Example rich rule:

```bash
sudo firewall-cmd --permanent \
  --add-rich-rule='rule family="ipv4" source address="10.20.30.0/24" port port="5432" protocol="tcp" accept'

sudo firewall-cmd --reload
sudo firewall-cmd --list-all
```

Review the active zone and source network before applying.

---

## 11.4 nftables

`nftables` is the modern Linux packet-filtering framework on many distributions. Inspect the active ruleset:

```bash
sudo nft list ruleset
```

Do not paste an isolated ruleset into a production host without understanding existing chains, priorities, policies and the distribution's firewall manager. UFW or firewalld may manage nftables rules for you.

## 11.5 Defense in depth for PostgreSQL

Use multiple controls:

- Bind PostgreSQL only to required interfaces.
- Restrict port access with host and network firewalls.
- Use narrow `pg_hba.conf` source ranges.
- Require strong authentication.
- Use TLS where required by the threat model.
- Grant database roles only necessary privileges.
- Monitor rejected connections and unusual access.

## 11.6 Firewall change validation

After every change:

```bash
sudo ufw status verbose
sudo ss -lntp
nc -vz <database-host> 5432
```

Also test an actual PostgreSQL login from an authorized client and verify that an unauthorized network cannot connect. Validate both IPv4 and IPv6 policies where applicable.

---

---

<!-- _class: lead -->
# 12. SSH and Remote Administration

**PostgreSQL Linux administration**

---

## 12.1 SSH fundamentals

SSH provides encrypted remote login and command execution. The server normally runs `sshd`; clients use `ssh`.

```bash
ssh dbadmin@<server-ip>
ssh -p 2222 dbadmin@<server-ip>
```

Use a DNS name or stable address appropriate to your environment.

## 12.2 Key-based authentication

Generate a key on the administrator's workstation:

```bash
ssh-keygen -t ed25519 -a 64
```

Copy the public key:

```bash
ssh-copy-id dbadmin@<server-ip>
```

Verify:

```bash
ssh dbadmin@<server-ip>
```

Protect the private key with a passphrase and secure local permissions. Never copy the private key to the database server.

## 12.3 SSH server configuration

Common configuration file:

```text
/etc/ssh/sshd_config
```

Inspect effective configuration:

```bash
sudo sshd -t
sudo sshd -T
```

Possible hardening settings, subject to environment policy:

```text
PermitRootLogin no
PubkeyAuthentication yes
PasswordAuthentication no
X11Forwarding no
```

Do not disable password authentication until key-based access has been tested in a second session and recovery access is confirmed. Configuration directives can be affected by included files and `Match` blocks.

After a reviewed change:

```bash
sudo sshd -t
sudo systemctl reload ssh
```

Use `sshd` as the service name on systems where that is the installed unit.

## 12.4 SSH file permissions

Typical client-side permissions:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub
chmod 600 ~/.ssh/authorized_keys
```

Server-side paths and ownership must be correct for the account. Incorrect permissions can cause public-key authentication to fail.

---

## 12.5 Secure administration practices

- Use named administrator accounts.
- Use SSH keys and a passphrase.
- Restrict source networks where practical.
- Use MFA through an approved access gateway where available.
- Keep the SSH server patched.
- Avoid exposing root login.
- Keep audit logs.
- Use a bastion or privileged access gateway for sensitive environments.
- Maintain emergency console access.

## 12.6 File transfer

```bash
scp backup.sql dbadmin@<server>:/home/dbadmin/
rsync -avz ./scripts/ dbadmin@<server>:/home/dbadmin/scripts/
```

For large database backups, consider bandwidth, encryption, integrity verification, retention and the supported backup strategy. `scp` or `rsync` is transport, not a complete PostgreSQL backup design.

## 12.7 SSH troubleshooting

```bash
ssh -vvv dbadmin@<server-ip>
sudo journalctl -u ssh -n 100 --no-pager
sudo ss -lntp | grep ':22'
```

Check:

- DNS and routing.
- Server reachability.
- SSH daemon status.
- Firewall rules.
- Correct username and key.
- File ownership and permissions.
- Server authentication policy.
- Account status and access controls.

---

---

<!-- _class: lead -->
# 13. Linux Performance Monitoring

**PostgreSQL Linux administration**

---

## 13.1 Why monitoring matters

PostgreSQL performance is influenced by CPU scheduling, RAM pressure, storage latency, network behavior, process limits and filesystem capacity. A DBA needs to identify which resource is constrained before changing database settings.

## 13.2 Essential tools

| Tool | Primary use |
|---|---|
| `top`, `htop` | Live process and CPU/memory view |
| `free` | Memory and swap summary |
| `vmstat` | CPU, memory, swap and system activity |
| `iostat` | CPU and block-device I/O |
| `iotop` | Per-process I/O activity |
| `sar` | Historical system statistics |
| `pidstat` | Per-process resource metrics |
| `ss` | Socket and network connection inspection |
| `ip` | Interfaces, addresses and routes |
| `df`, `du` | Filesystem capacity and directory usage |
| `journalctl` | Systemd journal logs |
| `lsof` | Open files and sockets |

Install sysstat tools on Ubuntu/Debian:

```bash
sudo apt install sysstat
```

On RHEL-family systems:

```bash
sudo dnf install sysstat
```

Depending on distribution defaults, historical collection may need to be enabled.

## 13.3 CPU monitoring

```bash
top
mpstat -P ALL 1
pidstat -u 1
```

Look at:

- User CPU.
- System CPU.
- Idle CPU.
- I/O wait.
- Run queue.
- Per-core imbalance.

A single busy core can constrain a workload even when overall CPU utilization looks moderate.

## 13.4 Memory monitoring

```bash
free -h
vmstat 1
sar -r 1
```

Look for:

- Low available memory.
- Sustained swap-in/swap-out.
- Reclaim activity.
- OOM events.
- Large process growth.

A non-zero swap allocation is not by itself proof of an active memory problem. Observe ongoing activity and application latency.

---

## 13.5 Disk monitoring

```bash
iostat -xz 1
iotop -o
pidstat -d 1
df -hT
df -i
```

Investigate:

- Latency and queueing.
- Throughput relative to workload.
- Device saturation.
- Filesystem capacity.
- Inode exhaustion.
- Storage errors in kernel logs.

Do not interpret `await` or `%util` in isolation, especially on modern multi-queue NVMe or virtual storage.

## 13.6 Network monitoring

```bash
ip -s link
sar -n DEV 1
ss -s
ss -lntp
```

Check errors, drops, retransmissions and interface throughput. For deeper diagnosis, use approved packet capture tools such as `tcpdump`, with appropriate privacy and security controls.

## 13.7 Historical metrics

```bash
sar -u
sar -r
sar -d
sar -n DEV
```

Historical data is essential for identifying whether an issue is new, periodic or workload-related. Configure retention and collection according to the organization's monitoring policy.

## 13.8 PostgreSQL and Linux correlation

Useful PostgreSQL views:

```sql
SELECT now(), count(*) AS connections
FROM pg_stat_activity;

SELECT state, count(*)
FROM pg_stat_activity
GROUP BY state
ORDER BY count(*) DESC;

SELECT datname, numbackends, xact_commit, xact_rollback,
       blks_read, blks_hit
FROM pg_stat_database;
```

Use `pg_stat_statements` for query workload analysis when installed and configured.

A practical investigation correlates:

- Query latency and wait events.
- CPU use and run queue.
- Available memory and swap activity.
- Device latency and I/O throughput.
- Network errors and connection counts.
- WAL generation and checkpoint behavior.
- Autovacuum and maintenance activity.

---

## 13.9 Monitoring architecture

A common infrastructure stack includes:

- Prometheus for time-series metrics.
- Node Exporter for Linux host metrics.
- PostgreSQL Exporter or an approved PostgreSQL integration.
- Grafana for dashboards.
- Alertmanager for alert routing.

Protect monitoring endpoints. Metrics may expose hostnames, topology, database names and operational details.

## 13.10 Initial alert candidates

Define thresholds from baselines and service objectives, not arbitrary universal values:

- Filesystem capacity and inode usage.
- Sustained CPU saturation.
- Memory pressure and OOM events.
- Sustained swap activity.
- Disk latency and I/O errors.
- PostgreSQL service availability.
- Connection saturation.
- Replication lag.
- WAL and backup capacity.
- Backup success and restore-test status.

---

---

<!-- _class: lead -->
# 14. Shell Scripting Fundamentals

**PostgreSQL Linux administration**

---

## 14.1 Why shell scripting matters to a DBA

Shell scripts automate repeatable operating-system tasks such as health checks, backup orchestration, log collection, service checks and maintenance workflows.

A script should be predictable, auditable, safe to rerun where possible and explicit about failure.

## 14.2 First script

Create a file:

```bash
nano system-info.sh
```

Contents:

```bash
#!/usr/bin/env bash
set -Eeuo pipefail

echo "Hostname: $(hostname)"
echo "Date: $(date --iso-8601=seconds)"
echo "Uptime:"
uptime

echo "Memory:"
free -h

echo "Disk:"
df -hT
```

Make executable and run:

```bash
chmod 750 system-info.sh
./system-info.sh
```

## 14.3 Variables and quoting

```bash
#!/usr/bin/env bash
set -Eeuo pipefail

HOSTNAME_VALUE="$(hostname)"
DATA_DIR="/var/lib/postgresql"

printf 'Host: %s\n' "$HOSTNAME_VALUE"
printf 'Data directory: %s\n' "$DATA_DIR"
```

Quote variable expansions unless word splitting and glob expansion are explicitly intended.

## 14.4 Positional arguments

```bash
#!/usr/bin/env bash
set -Eeuo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <hostname>" >&2
  exit 2
fi

TARGET_HOST="$1"
printf 'Target: %s\n' "$TARGET_HOST"
```

Validate arguments before using them in commands.

## 14.5 Conditions

```bash
if systemctl is-active --quiet postgresql; then
  echo "PostgreSQL service is active"
else
  echo "PostgreSQL service is not active" >&2
  exit 1
fi
```

Remember that the actual service name can vary.

## 14.6 Loops

```bash
for service in ssh cron postgresql; do
  if systemctl is-active --quiet "$service"; then
    printf '%s: active\n' "$service"
  else
    printf '%s: not active\n' "$service"
  fi
done
```

Do not assume every distribution uses the same service names.

---

## 14.7 Functions

```bash
log() {
  printf '[%s] %s\n' "$(date --iso-8601=seconds)" "$*"
}

log "Starting host check"
```

Keep functions focused and make their inputs and exit behavior clear.

## 14.8 Exit codes and error handling

```bash
#!/usr/bin/env bash
set -Eeuo pipefail

if ! command -v psql >/dev/null 2>&1; then
  echo "psql is not installed or not in PATH" >&2
  exit 1
fi

if ! sudo -u postgres psql -X -Atqc 'SELECT 1' >/dev/null; then
  echo "Local PostgreSQL query failed" >&2
  exit 1
fi

echo "Local PostgreSQL query succeeded"
```

`set -e` behavior has exceptions in conditional lists, pipelines and functions. Do not treat it as a complete error-handling strategy. Check important commands explicitly and return meaningful exit codes.

## 14.9 Logging

```bash
LOG_FILE="/var/log/postgres-health-check.log"

printf '[%s] health check started\n' "$(date --iso-8601=seconds)" \
  | sudo tee -a "$LOG_FILE"
```

A production script should define where logs go, who can read them, how they rotate and whether sensitive information might be written.

---

## 14.10 PostgreSQL health-check script

This example checks the local service and runs a simple local SQL query. Adapt the service name and authentication to your environment.

```bash
#!/usr/bin/env bash
set -Eeuo pipefail

SERVICE_NAME="${SERVICE_NAME:-postgresql}"

if ! systemctl is-active --quiet "$SERVICE_NAME"; then
  echo "ERROR: $SERVICE_NAME is not active" >&2
  exit 1
fi

if ! sudo -u postgres psql -X -Atqc 'SELECT 1' >/dev/null; then
  echo "ERROR: PostgreSQL query check failed" >&2
  exit 1
fi

echo "OK: service active and local SQL check succeeded"
```

A successful local query does not validate remote application connectivity, replication health, backup status or application-level behavior.

## 14.11 Backup orchestration principles

Before automating backups, define:

- PostgreSQL-supported backup method.
- Consistency and recovery requirements.
- Retention policy.
- Encryption and access control.
- Off-host or immutable copy strategy.
- Monitoring and alerting.
- Restore-test schedule.
- Failure handling and notification.

Do not create a production backup script by simply copying a live PostgreSQL data directory with `cp`. Use PostgreSQL-aware tools such as `pg_dump`, `pg_basebackup` or a supported backup platform, according to the recovery design.

## 14.12 Scheduling with cron and systemd timers

Inspect cron:

```bash
crontab -l
sudo crontab -l
```

Edit a user's crontab:

```bash
crontab -e
```

Cron has a limited environment. Use absolute paths, set required environment variables and log output.

Systemd timers provide service integration and can offer clearer logging and dependency management. Choose the scheduler that fits operational standards.

---

## 14.13 Shell scripting safety

- Use `#!/usr/bin/env bash` when Bash is required.
- Quote variable expansions.
- Validate all inputs.
- Use absolute paths for critical commands.
- Avoid parsing human-readable output when a machine-readable option exists.
- Never embed passwords in scripts or command-line arguments.
- Use secure credential files or a secret manager.
- Avoid destructive commands built from unchecked variables.
- Log actions and failures.
- Test in a lab and use ShellCheck.
- Make scripts idempotent where practical.
- Use locks to prevent overlapping runs when necessary.

Run static analysis:

```bash
shellcheck system-info.sh
```

Install ShellCheck from the distribution package or an approved source.

---

---

<!-- _class: lead -->
# 15. PostgreSQL Linux Readiness Checklist

**PostgreSQL Linux administration**

---

## Operating system

- [ ] Supported distribution and release confirmed.
- [ ] Kernel and architecture recorded.
- [ ] CPU and RAM inventory recorded.
- [ ] Hostname and DNS resolution verified.
- [ ] Time synchronization verified.
- [ ] Security updates and maintenance policy understood.

## Filesystem and storage

- [ ] Active data directory location identified.
- [ ] Storage devices and filesystems documented.
- [ ] Mount points and persistent mount configuration verified.
- [ ] Capacity and inode monitoring configured.
- [ ] Storage latency and health monitoring planned.
- [ ] WAL, backup and log capacity considered.
- [ ] Storage recovery and backup plan reviewed.

## Identity and permissions

- [ ] Dedicated PostgreSQL service account verified.
- [ ] Administrative accounts are named and controlled.
- [ ] Sudo permissions are least privilege.
- [ ] PostgreSQL data directory ownership is correct.
- [ ] No broad permissions such as `777` are applied.
- [ ] SSH keys and account access are protected.

## Services and security

- [ ] PostgreSQL service name and cluster identified.
- [ ] Service startup and journal logs understood.
- [ ] SSH access tested.
- [ ] Firewall allows only required sources and ports.
- [ ] PostgreSQL listener scope is intentional.
- [ ] Authentication and TLS requirements are documented.

## Performance and operations

- [ ] CPU, memory, disk and network tools installed.
- [ ] Baseline metrics collected.
- [ ] OOM and filesystem alerts configured.
- [ ] PostgreSQL and OS monitoring correlated.
- [ ] Shell scripts validated and logged.
- [ ] Backup and restore procedures tested.

---

---

<!-- _class: lead -->
# 16. Hands-on Linux Labs

**PostgreSQL Linux administration**

---

## Lab 1 – Linux server inventory

**Objective:** Capture a server baseline.

Tasks:

1. Identify distribution and kernel.
2. Record CPU count and model.
3. Record RAM and swap.
4. List disks and filesystems.
5. Record hostname, IP addresses and routes.

Commands:

```bash
cat /etc/os-release
uname -r
lscpu
free -h
swapon --show
lsblk -f
ip -br addr
ip route
```

**Deliverable:** A server inventory note.

## Lab 2 – Filesystem investigation

**Objective:** Understand directory and mount layout.

Tasks:

1. Inspect `/`, `/etc`, `/var`, `/usr` and `/home`.
2. Identify filesystems and mount points.
3. Compare `df` and `du`.
4. Check inode availability.
5. Locate PostgreSQL-related directories if PostgreSQL is installed.

```bash
findmnt
df -hT
df -i
sudo du -xhd1 /var 2>/dev/null | sort -h
```

**Deliverable:** A filesystem layout diagram.

## Lab 3 – User and group administration

**Objective:** Create a controlled DBA administration identity.

Tasks:

1. Create a `dbadmins` group.
2. Create a lab user.
3. Add the user to the group.
4. Verify membership.
5. Inspect the PostgreSQL service account.
6. Review sudo permissions.

**Deliverable:** A short identity and privilege report.

## Lab 4 – Permissions and ACLs

**Objective:** Demonstrate Linux access control.

Tasks:

1. Create a lab directory.
2. Set owner and group.
3. Apply `750` permissions.
4. Test access as a different user.
5. Add an ACL entry.
6. Inspect the effective ACL.

**Deliverable:** Before-and-after permission output.

---

## Lab 5 – Process investigation

**Objective:** Inspect processes and resource use.

Tasks:

1. List PostgreSQL processes if installed.
2. Identify PID, parent PID and owner.
3. Inspect CPU and memory.
4. List open files for a selected process.
5. Correlate a PostgreSQL backend PID with `pg_stat_activity`.

**Deliverable:** A process investigation record.

## Lab 6 – Systemd operations

**Objective:** Understand service lifecycle.

Tasks:

1. Identify the PostgreSQL unit or cluster.
2. Inspect its status and unit configuration.
3. Read recent journal entries.
4. Perform a controlled reload.
5. Verify service and SQL availability.

**Deliverable:** A service operations runbook.

## Lab 7 – Disk and mount inspection

**Objective:** Understand the storage layout without modifying data.

Tasks:

1. List block devices.
2. Identify filesystem types and UUIDs.
3. Inspect mount points.
4. Check capacity and inodes.
5. Review `/etc/fstab`.
6. Document the PostgreSQL data filesystem.

**Deliverable:** A storage inventory. Do not format or repartition a device for this lab.

## Lab 8 – LVM practice

**Objective:** Learn LVM on disposable virtual disks.

Tasks:

1. Add a disposable virtual disk to the VM.
2. Confirm its identity.
3. Create a PV, VG and LV.
4. Create a filesystem.
5. Mount it.
6. Extend the LV and filesystem.
7. Verify capacity.

**Deliverable:** An LVM diagram and command log. Never use the operating system or database disk as the disposable target.

---

## Lab 9 – Memory and swap observation

**Objective:** Understand Linux memory accounting.

Tasks:

1. Capture `free -h`.
2. Inspect `/proc/meminfo`.
3. Run `vmstat 1`.
4. Inspect swap.
5. Review PostgreSQL memory settings.
6. Check kernel logs for OOM events.

**Deliverable:** A memory baseline and interpretation.

## Lab 10 – Networking and PostgreSQL connectivity

**Objective:** Diagnose a database TCP connection.

Tasks:

1. Inspect interfaces and routes.
2. Resolve the database hostname.
3. Inspect the PostgreSQL listener.
4. Test port 5432 from an authorized client.
5. Test a real PostgreSQL login.
6. Record the difference between TCP success and database authentication success.

**Deliverable:** A connectivity troubleshooting flow.

## Lab 11 – Firewall and SSH

**Objective:** Secure remote access.

Tasks:

1. Inspect current firewall rules.
2. Confirm SSH access.
3. Configure key-based login.
4. Review SSH daemon configuration.
5. Add a source-restricted PostgreSQL firewall rule in the lab.
6. Test allowed and denied source paths.

**Deliverable:** A firewall and SSH change record. Maintain console access and do not risk locking yourself out.

## Lab 12 – Performance baseline

**Objective:** Capture host-level metrics.

Tasks:

1. Run `top` or `htop`.
2. Capture CPU metrics with `mpstat`.
3. Capture memory metrics with `vmstat`.
4. Capture disk metrics with `iostat`.
5. Inspect network interfaces.
6. Compare host metrics with PostgreSQL activity.

**Deliverable:** A short baseline report with observations.

---

## Lab 13 – Shell scripting

**Objective:** Write a reusable Linux health-check script.

Tasks:

1. Print hostname and timestamp.
2. Check PostgreSQL service status.
3. Run a local SQL health query.
4. Display memory and filesystem usage.
5. Return a non-zero exit code on failure.
6. Run ShellCheck and correct warnings.

**Deliverable:** A tested script and sample output.

## Lab 14 – Integrated PostgreSQL host readiness review

**Objective:** Apply the module as a DBA.

Tasks:

1. Review OS and hardware inventory.
2. Verify service account and directory permissions.
3. Inspect data and WAL storage capacity.
4. Review systemd status and logs.
5. Test local and remote connectivity.
6. Review firewall and SSH configuration.
7. Capture CPU, memory and disk metrics.
8. Produce a readiness report with risks and remediation actions.

**Deliverable:** A PostgreSQL Linux readiness report.

---

---

<!-- _class: lead -->
# 17. Common Troubleshooting Scenarios

**PostgreSQL Linux administration**

---

## Scenario 1 – PostgreSQL will not start

Check:

```bash
systemctl status postgresql --no-pager
journalctl -u postgresql -n 100 --no-pager
df -hT
df -i
findmnt
```

Investigate service configuration, data directory, permissions, port conflicts, storage mounts and PostgreSQL logs.

## Scenario 2 – PostgreSQL reports permission denied

Check every parent directory:

```bash
namei -l /path/to/data
stat /path/to/data
```

Confirm the service account can traverse parent directories and access the required files. Correct only the intended paths using the PostgreSQL package's documented ownership and permission model.

## Scenario 3 – Disk is full

```bash
df -hT
df -i
sudo du -xhd1 /var 2>/dev/null | sort -h
```

Identify the consumer before deleting anything. Do not manually delete PostgreSQL WAL files, relation files or unknown files from the data directory. Review log rotation, backup retention, replication slots and WAL retention with a PostgreSQL-aware procedure.

## Scenario 4 – Remote database connection fails

```bash
getent hosts <database-host>
ip route get <database-ip>
nc -vz <database-host> 5432
sudo ss -lntp | grep ':5432'
```

Then inspect PostgreSQL `listen_addresses`, `pg_hba.conf`, TLS settings and logs. Check both host and network firewalls.

## Scenario 5 – Linux load is high

```bash
uptime
top
vmstat 1
iostat -xz 1
pidstat -u 1
```

Determine whether the bottleneck is CPU, storage I/O, memory pressure or blocked tasks. Correlate with PostgreSQL waits and query workload.

---

## Scenario 6 – SSH access fails after a configuration change

Use console or out-of-band access. Validate the SSH configuration with `sshd -t`, inspect service logs and restore a known-good configuration. Do not repeatedly restart SSH or close the only working session before confirming a second login.

## Scenario 7 – PostgreSQL was killed unexpectedly

```bash
journalctl -k --since "2 hours ago"
journalctl -u postgresql --since "2 hours ago"
```

Check OOM events, kernel/storage errors, host maintenance, VM events and service logs. Determine whether the database performed crash recovery and verify application health.

---

---

<!-- _class: lead -->
# 18. Recommended Daily DBA Linux Commands

**PostgreSQL Linux administration**

---

## 18. Recommended Daily DBA Linux Commands

| Task | Command |
|---|---|
| OS version | `cat /etc/os-release` |
| Kernel | `uname -r` |
| Uptime/load | `uptime` |
| CPU | `lscpu` |
| Memory | `free -h` |
| Swap | `swapon --show` |
| Disks | `lsblk -f` |
| Filesystem usage | `df -hT` |
| Inodes | `df -i` |
| Mounts | `findmnt` |
| Processes | `ps aux` |
| Live processes | `top` |
| PostgreSQL processes | `pgrep -a postgres` |
| Service status | `systemctl status <unit>` |
| Service logs | `journalctl -u <unit>` |
| Interfaces | `ip -br addr` |
| Routes | `ip route` |
| Listening ports | `ss -lntp` |
| DNS lookup | `getent hosts <name>` |
| CPU history | `sar -u` |
| Disk I/O | `iostat -xz 1` |
| Open files | `lsof` |

---

---

<!-- _class: lead -->
# 19. What You Must Master

**PostgreSQL Linux administration**

---

## Suggested study sequence

| Stage | Topics | Suggested effort |
|---|---|---:|
| 1 | Server fundamentals and filesystem | 1–2 days |
| 2 | Users, groups and permissions | 1–2 days |
| 3 | Processes and systemd | 1–2 days |
| 4 | Disk, filesystems and LVM | 2–3 days |
| 5 | Memory and swap | 1 day |
| 6 | Networking, firewall and SSH | 2–3 days |
| 7 | Performance monitoring | 2 days |
| 8 | Bash scripting and integrated labs | 2–3 days |

**Suggested total:** Approximately 12–18 focused study days, depending on existing Linux experience and lab time.

## Next module

**Module 03 – PostgreSQL Installation and Environment Setup**

Suggested topics:

1. PostgreSQL installation architecture.
2. PostgreSQL package repositories.
3. Installing PostgreSQL on Ubuntu/Debian.
4. Installing PostgreSQL on RHEL-family Linux.
5. PostgreSQL binaries and directory layout.
6. Initial database cluster creation.
7. PostgreSQL service and cluster management.
8. `psql` installation and basic usage.
9. Connecting locally and remotely.
10. Initial configuration and validation.
11. PostgreSQL logs and startup troubleshooting.
12. Post-installation security checklist.

---

---

<!-- _class: lead -->
# Official Documentation and References

**PostgreSQL Linux administration**

---

## Official Documentation and References

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [PostgreSQL Linux downloads](https://www.postgresql.org/download/linux/)
- [Ubuntu Server Documentation](https://ubuntu.com/server/docs)
- [Debian Administrator's Handbook](https://www.debian.org/doc/manuals/debian-handbook/)
- [Red Hat Enterprise Linux Documentation](https://docs.redhat.com/)
- [Linux man-pages project](https://www.kernel.org/doc/man-pages/)
- [systemd Documentation](https://www.freedesktop.org/software/systemd/man/)
- [Bash Reference Manual](https://www.gnu.org/software/bash/manual/)
- [ShellCheck](https://www.shellcheck.net/)
- [Prometheus Node Exporter](https://prometheus.io/docs/guides/node-exporter/)

**Version note:** Linux commands and service names vary by distribution and release. PostgreSQL package layout and service management vary by installation method. Validate every production command against the target system before execution.

---

## Linux architecture: where PostgreSQL runs

```mermaid
flowchart TB
 A[PostgreSQL / SSH / monitoring apps]
 B[System libraries & system calls]
 C[Linux kernel]
 D[Hardware: CPU · RAM · disks · NIC]
 A --> B --> C --> D
 C --- E[Scheduler]
 C --- F[Memory manager]
 C --- G[Network stack]
 C --- H[Filesystem & drivers]
```

**Remember:** applications run in user space; the kernel manages shared resources and hardware.

---

## Linux filesystem: one tree, many mount points

```mermaid
flowchart TD
 R[/ root filesystem /]
 R --> ETC[/etc · configuration/]
 R --> VAR[/var · changing data/]
 R --> USR[/usr · programs/]
 R --> HOME[/home · user homes/]
 VAR --> LOG[/var/log · logs/]
 VAR --> LIB[/var/lib · persistent state/]
 LIB --> PG[/PostgreSQL data · location varies/]
```

A directory is not automatically a separate disk. Confirm the real layout with `findmnt`, `df` and `lsblk`.

---

## Linux identity and permission decision

```mermaid
flowchart TD
 P[Process requests file access] --> I[Effective UID / GIDs]
 I --> O{Owner match?}
 O -- Yes --> OP[Owner permission bits]
 O -- No --> G{Group match?}
 G -- Yes --> GP[Group permission bits]
 G -- No --> XP[Other permission bits]
 OP --> R[Allow or deny]
 GP --> R
 XP --> R
```

ACLs and security modules can add further controls. Use least privilege for PostgreSQL service accounts.

---

## Storage stack: from disk to PostgreSQL files

```mermaid
flowchart TB
 A[Physical / virtual disk] --> B[Partition or whole device]
 B --> C[Optional RAID / multipath / LVM]
 C --> D[Filesystem: ext4 / XFS / ...]
 D --> E[Mount point]
 E --> F[Directories and files]
 F --> G[PostgreSQL data / WAL / logs / backups]
```

Capacity, latency, durability and failure domains matter—not just free space.

---

## LVM: flexible storage layers

```mermaid
flowchart TB
 D1[Disk / partition] --> PV[Physical Volume]
 D2[Disk / partition] --> PV2[Physical Volume]
 PV --> VG[Volume Group: storage pool]
 PV2 --> VG
 VG --> LV1[Logical Volume: pgdata]
 VG --> LV2[Logical Volume: pgwal]
 LV1 --> FS1[Filesystem + mount]
 LV2 --> FS2[Filesystem + mount]
```

Growing a VG does not automatically grow an LV or its filesystem. Verify each layer.

---

## Network path to PostgreSQL

```mermaid
flowchart LR
 C[Client] --> DNS[DNS lookup]
 DNS --> ROUTE[Routing]
 ROUTE --> FW[Network / host firewall]
 FW --> PORT[TCP 5432 listener]
 PORT --> HBA[pg_hba.conf authentication]
 HBA --> DB[PostgreSQL session]
```

A successful TCP connection does not prove that PostgreSQL authentication or SQL access will succeed.

---

## PostgreSQL defense in depth

```mermaid
flowchart TB
 A[Approved client subnet] --> N[Network segmentation]
 N --> F[Host firewall: source-restricted 5432]
 F --> L[listen_addresses: required interfaces]
 L --> H[pg_hba.conf: narrow CIDR + auth]
 H --> T[TLS + strong authentication]
 T --> P[PostgreSQL roles & privileges]
```

Do not expose port 5432 broadly. Validate both authorized and unauthorized paths after a change.

---

## Monitoring: correlate the host and database

```mermaid
flowchart LR
 N[Node Exporter] --> PR[Prometheus]
 PE[PostgreSQL metrics / exporter] --> PR
 PR --> G[Grafana dashboards & alerts]
 PR --> AM[Alertmanager]
 L[Logs] --> O[Log platform]
 O --> G
```

Correlate CPU, memory, disk latency, network and PostgreSQL activity before changing settings.

---

## DBA troubleshooting: follow the evidence

```mermaid
flowchart TD
 A[Symptom: slow / unavailable] --> B[Confirm scope & time]
 B --> C[Check service and logs]
 C --> D[Check CPU / memory / I/O]
 D --> E[Check disk, mounts, permissions]
 E --> F[Check network, firewall, SSH]
 F --> G[Correlate PostgreSQL views]
 G --> H[Apply smallest safe fix]
 H --> I[Verify service and client path]
```

Record evidence and changes. Avoid restarting or killing processes before understanding the cause.

---

<!-- _class: lead -->
# Linux-ready PostgreSQL DBA

## The operating system is part of the database platform.

**Inspect first. Understand the layer. Change safely. Verify the result.**

### Daily habit
Check service health · CPU · memory · storage · network · logs · backups

---

## Final takeaway

A strong PostgreSQL DBA does not treat Linux as a black box.

- Know where PostgreSQL runs.
- Know which user owns it.
- Know where its data lives.
- Know what resources it consumes.
- Know how clients reach it.
- Know how to monitor, automate and recover it.

**Next:** apply these skills in the hands-on labs and integrated host-readiness review.