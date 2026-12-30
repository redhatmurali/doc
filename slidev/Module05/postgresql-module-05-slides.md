---
theme: default
title: Database and User Administration
info: Module 05 - databases, roles, privileges, connections, capacity and migration
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# Database and User Administration

Module 05 · Databases, roles, privileges, connections and migration

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Everyday PostgreSQL administration, done safely.

- Databases, schemas and tablespaces
- Roles, users, privileges and ownership
- Connections, capacity and migration

Principles: clear ownership, least privilege, no privilege surprises, a rollback plan.

**Practise only in a disposable lab**, never on production data.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Databases
2. Schemas
3. Tablespaces
4. Roles and users
5. Inheritance
6. Privileges

</div>
<div>

7. Default privileges and ownership
8. Connections
9. Capacity
10. Migration
11. Workflows and troubleshooting
12. Labs and checklist

</div>
</div>

---
layout: section
---

# 1. Databases

---

# Databases in a cluster

- A database is a logical container for schemas and objects
- **Cluster-wide:** roles, tablespaces
- **Per database:** schemas, tables, functions and most objects
- The database owner does **not** automatically own the objects inside it

```sql
\l+
SELECT datname, pg_get_userbyid(datdba) AS owner,
       datallowconn, datconnlimit, datistemplate
FROM pg_database ORDER BY datname;
```

---

# Create a database

```sql
CREATE DATABASE appdb
  OWNER = app_owner
  ENCODING = 'UTF8'
  CONNECTION LIMIT = 100;

CREATE DATABASE reporting
  TEMPLATE template0 OWNER report_owner ENCODING 'UTF8';
```

- The owner role must exist; you need `CREATEDB` or superuser
- `template0` gives a clean copy, needed for differing locale or encoding
- The source template must have no active connections
- Unquoted names fold to lowercase

---

# Modify a database

```sql
ALTER DATABASE appdb OWNER TO app_owner;
ALTER DATABASE appdb CONNECTION LIMIT 150;
ALTER DATABASE appdb ALLOW_CONNECTIONS false;
ALTER DATABASE appdb RENAME TO appdb_new;  -- no sessions allowed

ALTER DATABASE appdb SET statement_timeout = '60s';
ALTER DATABASE appdb RESET statement_timeout;
```

- Blocking connections does **not** disconnect existing sessions
- Database settings apply to **new** sessions; role or session settings can override them
- The connection limit does not apply to superusers

---

# Drop a database: permanent

```sql
DROP DATABASE IF EXISTS appdb_old;
DROP DATABASE appdb WITH (FORCE);   -- PostgreSQL 13+
```

- `IF EXISTS` avoids an error, not a mistake
- `FORCE` cannot override prepared transactions, active logical slots or subscriptions

**Before dropping:** confirm environment and name, approval, backup, export, drained traffic, dependencies and a second reviewer.

---

# Drain sessions first

```sql
-- Run from a different database
ALTER DATABASE appdb ALLOW_CONNECTIONS false;

SELECT pid, usename, application_name, client_addr, state, query
FROM pg_stat_activity WHERE datname = 'appdb';

SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = 'appdb' AND pid <> pg_backend_pid();

DROP DATABASE appdb;
```

Termination rolls back open transactions. Get approval first.

---
layout: section
---

# 2. Schemas

---

# Schema management

```sql
\dn+
CREATE SCHEMA sales AUTHORIZATION app_owner;
ALTER SCHEMA sales OWNER TO app_owner;
ALTER SCHEMA sales RENAME TO sales_archive;

DROP SCHEMA sales;           -- only if empty
DROP SCHEMA sales CASCADE;   -- review dependencies first
```

- Schemas are namespaces inside one database
- Changing a schema owner does **not** change its objects' owners
- `CASCADE` can remove dependent objects in other schemas

---

# search_path and schema privileges

```sql
SHOW search_path;
ALTER ROLE app_user IN DATABASE appdb
  SET search_path = sales, public;

GRANT USAGE  ON SCHEMA sales TO app_user;       -- look up objects
GRANT CREATE ON SCHEMA sales TO app_developer;  -- create objects
```

- Anyone with `CREATE` in a schema on your path can influence name resolution
- Schema-qualify names in sensitive code
- PostgreSQL 15+ no longer gives `PUBLIC` `CREATE` on schema `public` in new databases

---
layout: section
---

# 3. Tablespaces

---
zoom: 0.95
---

# Create and use a tablespace

```bash
sudo mkdir -p /data/pg-tablespaces/fastspace
sudo chown postgres:postgres /data/pg-tablespaces/fastspace
sudo chmod 700 /data/pg-tablespaces/fastspace
```

```sql
CREATE TABLESPACE fastspace
  LOCATION '/data/pg-tablespaces/fastspace';

CREATE TABLE sales.orders_archive (
  order_id bigint, created_at timestamptz
) TABLESPACE fastspace;

CREATE INDEX orders_archive_created_idx
  ON sales.orders_archive (created_at) TABLESPACE fastspace;
```

A tablespace is **not** backup or high availability.

---

# Defaults versus moving data

| Command | Effect |
|---|---|
| `ALTER DATABASE ... SET default_tablespace` | New objects only |
| `ALTER ROLE ... SET default_tablespace` | New objects only |
| `ALTER TABLE ... SET TABLESPACE` | **Moves** the table |
| `ALTER INDEX ... SET TABLESPACE` | **Moves** the index |
| `ALTER DATABASE ... SET TABLESPACE` | **Moves** the database's default storage |

Moves cause heavy I/O, WAL and locks. Moving a database requires no connections. Plan a maintenance window.

---
zoom: 0.9
---

# Drop a tablespace

```sql
-- Which databases still use it?
SELECT d.datname
FROM pg_tablespace t,
     LATERAL pg_tablespace_databases(t.oid) AS u(dbid)
JOIN pg_database d ON d.oid = u.dbid
WHERE t.spcname = 'fastspace';

-- In each of those databases
SELECT c.oid::regclass
FROM pg_class c JOIN pg_database d ON d.datname = current_database()
WHERE c.reltablespace = (SELECT oid FROM pg_tablespace
                         WHERE spcname = 'fastspace')
   OR (c.reltablespace = 0 AND d.dattablespace =
       (SELECT oid FROM pg_tablespace WHERE spcname = 'fastspace'));

DROP TABLESPACE fastspace;
```

It must be empty. Never delete the directory first.

---
layout: section
---

# 4. Roles and users

---

# Roles are users and groups

- A role **with** `LOGIN` is a user
- A role **without** `LOGIN` is a group or owner role
- `CREATE USER` is `CREATE ROLE ... LOGIN`

```sql
CREATE ROLE app_readonly NOLOGIN;              -- group
CREATE ROLE db_operator LOGIN CREATEDB;        -- operator
CREATE ROLE report_user LOGIN CONNECTION LIMIT 15;
\du+
```

---
zoom: 0.9
---

# Role attributes

| Attribute | Allows |
|---|---|
| `LOGIN` | Logging in |
| `SUPERUSER` | Bypassing most permission checks |
| `CREATEDB` | Creating databases |
| `CREATEROLE` | Creating and managing roles |
| `REPLICATION` | Replication connections |
| `BYPASSRLS` | Ignoring row-level security |
| `INHERIT` | Using member privileges automatically |

Least privilege: no `SUPERUSER` for applications or routine operators.

---

# Passwords, expiry and disabling

```text
\password app_user
```

```sql
ALTER ROLE app_user CONNECTION LIMIT 20;
ALTER ROLE temporary_user VALID UNTIL '2027-01-31 23:59:59+00';
ALTER ROLE app_user NOLOGIN;
```

- `\password` keeps clear text out of history and logs
- Use SCRAM; never put passwords in scripts or source control
- `VALID UNTIL` expires the **password**, not other login methods
- `NOLOGIN` blocks new logins only; existing sessions stay

---

# Offboarding and dropping a role

1. Confirm identity and business owner
2. Disable login
3. Review and, if approved, end sessions
4. Transfer owned objects (**in every database**)
5. Remove memberships, grants and credentials
6. Drop the role after validation
7. Record the change

```sql
DROP ROLE app_old_user;   -- fails while dependencies remain
```

---
layout: section
---

# 5. Inheritance

---

# Group roles

```mermaid {scale: 0.7}
flowchart LR
  A[alice_login] -->|member of| R[app_readonly]
  B[bob_login] -->|member of| R
  R --> U[USAGE on schema]
  R --> S[SELECT on tables]
```

```sql
GRANT app_readonly TO alice_login, bob_login;
REVOKE app_readonly FROM alice_login;
```

Grant privileges once to the group, then manage people by membership.

---

# INHERIT, SET ROLE and options

```sql
GRANT app_readonly TO alice_login
  WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;   -- 16+

SET ROLE app_readonly;
SELECT session_user, current_user;
RESET ROLE;

SELECT u.rolname AS member, g.rolname AS granted,
       m.admin_option, m.inherit_option, m.set_option
FROM pg_auth_members m
JOIN pg_roles u ON u.oid = m.member
JOIN pg_roles g ON g.oid = m.roleid;
```

`session_user` logged in; `current_user` is checked for permissions. In 16+, inheritance is set **per membership**.

---
layout: section
---

# 6. Privileges

---

# Privilege layers

```mermaid {scale: 0.65}
flowchart LR
  A[CONNECT database] --> B[USAGE schema] --> C[Object privilege] --> D[Sequence or function] --> E[Row-level security]
```

| Object | Privileges |
|---|---|
| Database | `CONNECT`, `CREATE`, `TEMPORARY` |
| Schema | `USAGE`, `CREATE` |
| Table | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `REFERENCES`, `TRIGGER` |
| Sequence | `USAGE`, `SELECT`, `UPDATE` |
| Function | `EXECUTE` |

Connecting does not mean a role can read anything.

---

# PUBLIC means everyone

By default `PUBLIC` can **connect** to a new database, create temporary tables and **execute** new functions.

```sql
REVOKE CONNECT, TEMPORARY ON DATABASE appdb FROM PUBLIC;
GRANT  CONNECT ON DATABASE appdb TO app_runtime;

REVOKE CREATE ON SCHEMA public FROM PUBLIC;
```

- Without the first `REVOKE`, granting `CONNECT` restricts nobody
- Check application and extension needs before revoking

---

# GRANT

```sql
GRANT SELECT, INSERT, UPDATE ON sales.orders TO app_user;
GRANT SELECT (order_id, created_at, status)
  ON sales.orders TO report_user;              -- columns
GRANT SELECT ON ALL TABLES IN SCHEMA reporting TO report_user;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA sales TO app_user;
GRANT EXECUTE ON FUNCTION sales.calculate_tax(numeric) TO app_user;
GRANT SELECT ON sales.orders TO reporting_admin WITH GRANT OPTION;
```

- `ALL TABLES` covers **existing** tables only
- `ALL PRIVILEGES` is not ownership
- `serial` columns need sequence `USAGE`; identity columns do not for inserts

---

# REVOKE and verify

```sql
REVOKE INSERT, UPDATE, DELETE ON sales.orders FROM report_user;
REVOKE GRANT OPTION FOR SELECT ON sales.orders FROM reporting_admin;

SELECT has_database_privilege('app_user', 'appdb', 'CONNECT');
SELECT has_schema_privilege('app_user', 'sales', 'USAGE');
SELECT has_table_privilege('app_user', 'sales.orders', 'SELECT');

\dp sales.*
```

- `RESTRICT` (default) stops if dependent grants exist; `CASCADE` removes them
- Also test as the real role

---
layout: section
---

# 7. Default privileges and ownership

---

# Default privileges

```sql
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA sales
  GRANT SELECT ON TABLES TO report_user;

ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA sales
  GRANT USAGE, SELECT ON SEQUENCES TO app_user;

ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA sales
  REVOKE SELECT ON TABLES FROM report_user;

\ddp
```

- Affects **future** objects only
- Applies to objects created **by that role**: if another role runs migrations, grants are missing

---

# Function EXECUTE: a common trap

A per-schema revoke **cannot** remove the built-in `PUBLIC` grant.

```sql
-- Has no effect on the PUBLIC default
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- Works: global for this creating role
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
```

Existing functions need an ordinary `REVOKE`.

---

# Ownership

```sql
ALTER DATABASE appdb OWNER TO app_owner;
ALTER SCHEMA sales OWNER TO app_owner;
ALTER TABLE sales.orders OWNER TO app_owner;
ALTER SEQUENCE sales.orders_order_id_seq OWNER TO app_owner;
ALTER FUNCTION sales.calculate_tax(numeric) OWNER TO app_owner;
```

- Owners can alter, drop and grant; `ALL PRIVILEGES` cannot make someone an owner
- A sequence linked to a table column follows the table's owner

---

# REASSIGN OWNED and DROP OWNED

```sql
REASSIGN OWNED BY old_owner TO new_owner;
DROP OWNED BY old_role;
```

| Command | Does |
|---|---|
| `REASSIGN OWNED` | Transfers ownership |
| `DROP OWNED` | **Drops** owned objects and revokes grants |

- Both work on the current database plus some shared objects: repeat per database
- Inventory everything first

---
zoom: 0.9
---

# Recommended ownership model

| Role | Login | Purpose |
|---|---|---|
| `app_owner` | No | Owns application objects |
| `app_migrator` | Yes | Runs approved migrations |
| `app_runtime` | Yes | Application reads and writes |
| `app_readonly` | No | Read-only privileges |
| `report_user` | Yes | Member of `app_readonly` |

```sql
GRANT app_owner TO app_migrator WITH INHERIT FALSE, SET TRUE;
ALTER ROLE app_migrator IN DATABASE appdb SET role = 'app_owner';
```

Migrations then create objects owned by `app_owner`, so defaults apply.

---
layout: section
---

# 8. Connections

---

# Inspect connections

```sql
SHOW max_connections;
SHOW superuser_reserved_connections;

SELECT datname, usename, state, count(*)
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY datname, usename, state
ORDER BY count(*) DESC;

SELECT pid, usename, now() - xact_start AS age, left(query, 100)
FROM pg_stat_activity
WHERE state LIKE 'idle in transaction%'
ORDER BY xact_start;
```

Without the `backend_type` filter, background processes are counted too.

---

# Cancel versus terminate

```sql
SELECT pg_cancel_backend(<pid>);     -- stops the current query
SELECT pg_terminate_backend(<pid>);  -- ends the session
```

Verify PID, user, database and business impact first.

## Connection exhaustion

1. Find sources by application, user and state
2. Check leaks, idle transactions and the pooler
3. Keep DBA access reserved
4. Cancel or terminate only if approved
5. Fix the cause; do not just raise `max_connections`

---
layout: section
---

# 9. Capacity

---

# Size queries

```sql
SELECT datname, pg_size_pretty(pg_database_size(datname))
FROM pg_database ORDER BY pg_database_size(datname) DESC;

SELECT relid::regclass,
       pg_size_pretty(pg_relation_size(relid))       AS heap,
       pg_size_pretty(pg_indexes_size(relid))        AS indexes,
       pg_size_pretty(pg_total_relation_size(relid)) AS total
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 20;
```

---

# Schema size and disk usage

```sql
SELECT n.nspname,
       pg_size_pretty(sum(pg_total_relation_size(c.oid)))
FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relkind IN ('r', 'm')
  AND n.nspname NOT IN ('pg_catalog', 'information_schema')
GROUP BY n.nspname
ORDER BY sum(pg_total_relation_size(c.oid)) DESC;
```

```bash
df -hT
df -i
```

Database size excludes WAL, logs, temp files and backups. Alert on **time to full**, not only percentage.

---
layout: section
---

# 10. Migration

---

# Choose a method

| Migration | Approach |
|---|---|
| One database | `pg_dump`, `pg_restore` |
| Whole cluster, logical | `pg_dumpall` or coordinated dumps |
| Physical | Base backup or supported storage method |
| Major version | `pg_upgrade`, dump/restore, logical replication |
| Low downtime | Logical replication or migration tooling |

**Inventory first:** versions, sizes, roles, owners, tablespaces, extensions, collation, HBA and TLS, slots, jobs, drivers.

---

# Dump and restore

```bash
pg_dumpall --globals-only -h source-db -U postgres -f globals.sql

pg_dump -h source-db -U backup_user -d appdb -Fc -f appdb.dump

pg_restore -h target-db -U restore_user -d appdb --verbose appdb.dump

pg_dump ... -d appdb --schema-only -f appdb-schema.sql
pg_dump ... -d appdb --data-only -Fc -f appdb-data.dump
```

- Restore globals before the database; protect the file (it holds password hashes)
- Database grants and `ALTER DATABASE ... SET` settings are restored only with `pg_restore --create`
- Keep passwords out of commands

---

# Validate, cut over, roll back

<div class="grid grid-cols-2 gap-8">
<div>

## Validate

- Objects and row counts
- Sequence values
- Constraints, indexes
- Functions, extensions
- Owners and grants
- Application workflows

</div>
<div>

## Cut over

1. Test the target
2. Initial load
3. Stop writes
4. Final sync
5. Validate
6. Switch and monitor
7. Retain the source

</div>
</div>

**Rollback:** define triggers, approver and how writes on the target are reconciled. Repointing to the old server alone can lose data.

---
layout: section
---

# 11. Workflows and troubleshooting

---
zoom: 0.95
---

# Provision an application database

```sql
CREATE ROLE app_owner NOLOGIN;
CREATE ROLE app_runtime LOGIN;
CREATE DATABASE appdb OWNER app_owner;
REVOKE CONNECT, TEMPORARY ON DATABASE appdb FROM PUBLIC;
GRANT CONNECT ON DATABASE appdb TO app_runtime;

\c appdb
CREATE SCHEMA app AUTHORIZATION app_owner;
GRANT USAGE ON SCHEMA app TO app_runtime;

ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_runtime;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT USAGE, SELECT ON SEQUENCES TO app_runtime;
```

Set passwords with `\password`, then test with a sample object.

---

# Provision a read-only user

```sql
CREATE ROLE report_group NOLOGIN;
CREATE ROLE report_user LOGIN;
GRANT report_group TO report_user;

GRANT CONNECT ON DATABASE appdb TO report_group;
GRANT USAGE ON SCHEMA reporting TO report_group;
GRANT SELECT ON ALL TABLES IN SCHEMA reporting TO report_group;

ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA reporting
  GRANT SELECT ON TABLES TO report_group;
```

Test as `report_user`. Use the role that really creates reporting objects.

---
zoom: 0.9
---

# Common problems

| Symptom | Check |
|---|---|
| Permission denied: database | `has_database_privilege`, membership |
| Permission denied: schema | `has_schema_privilege` |
| Permission denied: table | `has_table_privilege`, RLS |
| New tables inaccessible | Creating role, default privileges, schema |
| Cannot drop role | Owned objects and grants in all databases |
| Cannot drop database | Sessions, prepared transactions, subscriptions |
| Restore fails | Roles, extensions, paths, versions; fix the **first** error |

---

# Privilege audit

- Roles with `SUPERUSER`, `CREATEDB`, `CREATEROLE`, `REPLICATION`, `BYPASSRLS`
- Broad memberships and grants to `PUBLIC`
- Stale or ownerless login roles
- Over-broad default privileges

**Record every change:** date, operator, environment, reason, commands, before and after, validation, rollback.

---
layout: section
---

# 12. Labs and checklist

---
zoom: 0.92
---

# Hands-on labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Database inventory | 8 | GRANT and REVOKE |
| 2 | Create and modify | 9 | Default privileges |
| 3 | Safe deletion | 10 | Ownership transfer |
| 4 | Schemas | 11 | Connections |
| 5 | Tablespaces | 12 | Capacity report |
| 6 | Roles and users | 13 | Dump and restore |
| 7 | Inheritance | 14 | Full provisioning project |

Prefix lab objects with `lab_` and clean up only what you created.

---

# Production checklist

<div class="grid grid-cols-2 gap-8">
<div>

- Correct owners assigned
- Restore tested
- Applications are not superusers
- Every login has an owner
- `PUBLIC` privileges reviewed
- Defaults set for real creators

</div>
<div>

- Search path controlled
- Tablespaces mounted and backed up
- Sessions and growth monitored
- WAL, log and backup space watched
- Cutover and rollback approved
- Source kept until window closes

</div>
</div>

---

# What you must master

<div class="grid grid-cols-2 gap-8">
<div>

- Database lifecycle
- Database owner vs object owner
- Schemas and search path
- Tablespaces
- Login vs group roles
- Inheritance

</div>
<div>

- Privileges and grant options
- Default privileges
- Ownership transfer
- Safe session termination
- Size reporting
- Dump, restore, validation

</div>
</div>

Suggested effort: **15–19 focused study days**.

---
layout: center
class: text-center
---

# Next: Module 06

## SQL and Query Fundamentals for DBAs

[PostgreSQL documentation](https://www.postgresql.org/docs/)
