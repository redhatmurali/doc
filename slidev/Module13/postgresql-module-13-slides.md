---
theme: default
title: PostgreSQL Security Administration
info: Module 13 - authentication, TLS, roles, row security, auditing and hardening
colorSchema: light
transition: slide-left
layout: cover
class: cover-slide
---

# PostgreSQL Security Administration

Module 13 · authentication, TLS, roles, row security, auditing and hardening

<style>
.slidev-layout.cover-slide { background: #336791; color: #fff; }
.slidev-layout.cover-slide h1 { color: #fff; }
</style>

---

# Module objective

Design, configure and review the controls that protect a PostgreSQL service and its data.

Access should be intentional, verifiable and limited.

Lab: a dedicated instance. Never change production authentication without a tested way back in.

---

# Agenda

<div class="grid grid-cols-2 gap-8">
<div>

1. Architecture
2. Authentication and passwords
3. LDAP and certificates
4. TLS
5. pg_hba.conf
6. Roles and least privilege

</div>
<div>

7. Row-level security
8. Encryption
9. Audit logging and pgAudit
10. Review and monitoring
11. Hardening and patching
12. Labs

</div>
</div>

---
layout: section
---

# 1. Architecture

---
zoom: 0.85
---

# Layers

| Layer | Controls |
|---|---|
| Host | OS accounts, file permissions |
| Network | Firewall, private networks |
| Connection | TLS and certificate validation |
| Authentication | Who is connecting |
| Authorization | Roles, grants, row policies |
| Data | Encryption, backups, secrets |
| Audit | Logs and review |
| Lifecycle | Patching, access reviews |

---

# Principles

<div class="grid grid-cols-2 gap-8">
<div>

- Deny unless required
- Individual human accounts
- No shared administrators
- No application superusers
- Restrict network sources

</div>
<div>

- Encrypt over untrusted networks
- Protect secrets and backups
- Log privileged activity
- Separate login from ownership
- Test recovery and admin access

</div>
</div>

---

# Role categories

- Application login
- Object owner or deployment
- Read-only reporting
- Read and write service
- Monitoring and backup
- Database administrators
- Break-glass emergency access

---
layout: section
---

# 2. Authentication

---
zoom: 0.85
---

# Methods

| Method | Use |
|---|---|
| `trust` | No check: avoid |
| `password` | Clear text: only inside TLS |
| `md5` | Deprecated in 18 |
| `scram-sha-256` | Preferred password method |
| `peer` / `ident` | OS or ident identity |
| `ldap`, `cert` | Directory, client certificate |
| `gss`, `sspi`, `pam` | Platform services |
| `radius` | Removed in 19 |
| `oauth` | OAuth tokens, 18+ |

---

# First match wins

- Records are read top to bottom
- The first record matching type, database, user and address decides
- A failed login does **not** fall through
- Put specific rules before broad ones

```sql
SHOW hba_file;
SELECT line_number, type, database, user_name, address,
       auth_method, options, error
FROM pg_hba_file_rules ORDER BY line_number;
SELECT pg_reload_conf();
```

Open sessions are not re-authenticated.

---

# Passwords

```sql
CREATE ROLE app_login LOGIN;
```

```text
\password app_login
```

- `\password` keeps the password out of history and server logs
- Unique passwords; no secrets in Git or command lines
- Rotate after exposure; remove unused logins
- Core has no complete password lifecycle policy

---

# Password file

```text
hostname:port:database:username:password
```

```bash
chmod 0600 ~/.pgpass
```

libpq ignores the file on Unix if others can read it. Never put real passwords in documents or tickets.

---

# SCRAM-SHA-256

```ini
password_encryption = 'scram-sha-256'     # default since 14
# pg_hba.conf
hostssl  appdb  app_login  10.20.30.0/24  scram-sha-256
```

- Challenge-response: the password is not sent
- It does **not** encrypt traffic: use TLS
- Changing the setting converts nothing: reset each password

---

# Migrating from MD5

1. Check driver and libpq support
2. Set `password_encryption`
3. Reset affected passwords
4. Change HBA rules to `scram-sha-256`
5. Test new connections
6. Remove MD5 rules
7. Watch authentication failures

---

# Find remaining MD5 verifiers

```sql
SELECT rolname
FROM pg_authid
WHERE rolpassword LIKE 'md5%';
```

Superuser only. Returns names, never the verifiers themselves.

---
layout: section
---

# 3. LDAP and certificates

---

# LDAP modes

| Mode | Options | Flow |
|---|---|---|
| Simple bind | `ldapprefix`, `ldapsuffix` | Bind as the built name |
| Search + bind | `ldapbasedn`, search options | Find the user, then bind |

Mixing the two sets of options is an error.

LDAP checks the password only. The role must already exist, and grants stay in PostgreSQL.

---

# LDAP with TLS

```ini
# LDAPS (port 636), search + bind
hostssl appdb +app_users 10.20.30.0/24 ldap \
    ldapserver=ldap.example.internal ldapscheme=ldaps \
    ldapbasedn="dc=example,dc=internal"

# StartTLS (port 389), search + bind
hostssl appdb +app_users 10.20.30.0/24 ldap \
    ldapserver=ldap.example.internal ldaptls=1 \
    ldapbasedn="dc=example,dc=internal"
```

Alternatives: use one, not both. `ldaptls=1` means StartTLS. `pg_hba_file_rules` did not flag StartTLS on port 636.

---

# LDAP requirements

<div class="grid grid-cols-2 gap-8">
<div>

- Trusted server, TLS, validated certificate
- Restricted bind account, protected password
- Restricted client networks

</div>
<div>

## Test

- Good and bad password
- Unknown or disabled user
- Directory outage
- Certificate expiry
- Search filter

</div>
</div>

---

# Certificate authentication

```ini
# postgresql.conf
ssl_ca_file = 'root.crt'          # CA that signs client certificates

# pg_hba.conf
hostssl appdb cert_login  10.20.30.0/24 cert
hostssl appdb +cert_users 10.20.30.0/24 cert map=client_cert_map

# pg_ident.conf
client_cert_map   app-client-01   app_login
```

By default the certificate's CN must equal the role name. `app_login` must be a member of `cert_users`.

---

# Certificate lifecycle

- Approved CA, one identity per client
- Protect private keys
- Sensible validity; renew before expiry
- Revoke compromised certificates (`ssl_crl_file`)
- Remove obsolete trust anchors
- Monitor expiry

TLS alone does not mean the client certificate is checked.

---
layout: section
---

# 4. TLS

---

# Enable SSL

```ini
ssl = on
ssl_cert_file = 'server.crt'
ssl_key_file  = 'server.key'
ssl_ca_file   = 'root.crt'
```

```bash
chmod 0600 server.key      # readable by the server account
```

Reload applies certificate changes.

---

# Verify the server

```bash
psql "host=db.example.internal dbname=appdb user=app_login \
  sslmode=verify-full sslrootcert=/path/to/root.crt"
```

| sslmode | Encrypts | Checks CA | Checks name |
|---|---|---|---|
| `prefer` (default) | If offered | No | No |
| `require` | Yes | Only if a root file exists | No |
| `verify-ca` | Yes | Yes | No |
| `verify-full` | Yes | Yes | Yes |

---

# Require TLS

```ini
hostssl    all  all  10.20.30.0/24  scram-sha-256
hostnossl  all  all  10.20.30.0/24  reject
```

```sql
SELECT a.pid, a.usename, a.datname, s.ssl, s.version, s.cipher
FROM pg_stat_activity a
JOIN pg_stat_ssl s USING (pid)
WHERE a.backend_type = 'client backend';
```

---

# TLS troubleshooting

<div class="grid grid-cols-2 gap-8">
<div>

- Expired certificate
- Hostname mismatch
- CA chain
- Key permissions

</div>
<div>

- `hostssl` rule matching
- Client `sslmode`
- Server log
- DNS name used

</div>
</div>

---
layout: section
---

# 5. pg_hba.conf

---

# Record format

```text
TYPE  DATABASE  USER  ADDRESS  METHOD  [OPTIONS]
```

Types: `local`, `host`, `hostssl`, `hostnossl`, `hostgssenc`, `hostnogssenc`.

```ini
host all all 0.0.0.0/0 trust      # never do this
```

---

# A baseline

```ini
local      all    postgres                   peer
host       all    postgres   127.0.0.1/32    scram-sha-256
hostssl    appdb  app_login  10.20.30.0/24   scram-sha-256
hostnossl  appdb  app_login  10.20.30.0/24   reject
host       all    all        0.0.0.0/0       reject
host       all    all        ::/0            reject
```

- Without line 2, the final rules reject **local TCP** too
- Other local users have no rule, so they are refused
- Add narrow rules for replication, monitoring and backups **above** the rejects
- HBA does not replace a firewall

---

# Troubleshooting

1. Which file is active?
2. Rule order
3. Connection type
4. Database and role
5. Source address
6. TLS state
7. Method
8. LDAP or certificate dependencies
9. Parse errors
10. Server log

---
layout: section
---

# 6. Roles and least privilege

---

# Create the model

```sql
CREATE ROLE app_owner NOLOGIN;
CREATE ROLE app_read  NOLOGIN;
CREATE ROLE app_write NOLOGIN;
CREATE ROLE service_api LOGIN;
CREATE ROLE report_user LOGIN;

CREATE SCHEMA app AUTHORIZATION app_owner;

GRANT app_read TO report_user;
GRANT app_read, app_write TO service_api;
```

PostgreSQL 16 added per-membership `INHERIT`, `SET` and `ADMIN` options.

---

# Grant privileges

```sql
GRANT CONNECT ON DATABASE appdb TO app_read, app_write;
GRANT USAGE ON SCHEMA app TO app_read, app_write;

GRANT SELECT ON ALL TABLES IN SCHEMA app TO app_read;
GRANT SELECT, INSERT, UPDATE, DELETE
  ON ALL TABLES IN SCHEMA app TO app_write;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA app TO app_write;
```

`app_write` needs its own schema `USAGE`, or it depends on also having `app_read`.

---

# Default privileges

```sql
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT SELECT ON TABLES TO app_read;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_write;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT USAGE, SELECT ON SEQUENCES TO app_write;
```

Only objects created **later**, by **that** role.

---

# Inspect roles

```sql
SELECT rolname, rolsuper, rolcreaterole, rolcreatedb,
       rolcanlogin, rolreplication, rolbypassrls
FROM pg_roles ORDER BY rolname;

SELECT m.rolname AS member, g.rolname AS granted_role, a.admin_option
FROM pg_auth_members a
JOIN pg_roles m ON m.oid = a.member
JOIN pg_roles g ON g.oid = a.roleid
ORDER BY 1, 2;
```

---

# Least privilege

| Role | Responsibility |
|---|---|
| `app_owner` | Owns objects; no login |
| `app_read` | Read only |
| `app_write` | DML |
| `app_login` | Application identity |
| `monitor_role` | Approved visibility |
| `backup_role` | What the backup tool needs |
| `dba_admin` | Controlled administration |

---

# Trim access

```sql
REVOKE CREATE ON SCHEMA public FROM PUBLIC;  -- already so in new 15+
ALTER ROLE former_user NOLOGIN;
```

- Avoid `GRANT ALL` to application logins
- Review superusers, `CREATEROLE`, `BYPASSRLS`, owners, `PUBLIC`, dormant accounts
- Check ownership and dependencies before `DROP ROLE`

---
layout: section
---

# 7. Row-level security

---

# Enable and create a policy

```sql
ALTER TABLE app.customer_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON app.customer_records
USING (tenant_id =
  nullif(current_setting('app.tenant_id', true), '')::bigint)
WITH CHECK (tenant_id =
  nullif(current_setting('app.tenant_id', true), '')::bigint);
```

Enabled with no applicable policy means no rows. Grants are still needed.

---

# Why nullif

```sql
BEGIN;
SELECT set_config('app.tenant_id', '1001', true);
SELECT * FROM app.customer_records;
COMMIT;
SELECT * FROM app.customer_records;   -- same pooled connection
```

After `COMMIT` the setting is an **empty string**, not NULL. Without `nullif`:

```text
ERROR:  invalid input syntax for type bigint: ""
```

---

# Trust boundary

- Anyone who can run SQL can set `app.tenant_id`
- The application must derive it from the authenticated user
- Use transaction-local values with connection pools
- RLS does not replace authentication or grants

---

# USING and WITH CHECK

- `USING`: which existing rows are visible or targetable
- `WITH CHECK`: which new row values are allowed
- Permissive policies combine with **OR**
- Restrictive policies combine with **AND**
- At least one permissive policy is needed

---

# Bypass

| Role | Subject to RLS? |
|---|---|
| Superuser | No |
| `BYPASSRLS` | No |
| Table owner | Only with `FORCE` |
| Others | Yes |

```sql
ALTER TABLE app.customer_records FORCE ROW LEVEL SECURITY;
```

---

# Inspect RLS

```sql
SELECT schemaname, tablename, policyname, permissive,
       roles, cmd, qual, with_check
FROM pg_policies ORDER BY 1, 2, 3;

SELECT oid::regclass, relrowsecurity, relforcerowsecurity
FROM pg_class
WHERE relrowsecurity;
```

`pg_tables` has `rowsecurity` but **no** `forcerowsecurity` column.

---

# Test as the application role

1. Read own tenant
2. Try another tenant
3. Insert allowed and forbidden rows
4. Update, and try to move a row
5. Delete
6. Owner and admin behaviour
7. Pooled connection reuse
8. Recheck after migrations

---
layout: section
---

# 8. Encryption

---

# In transit and at rest

| Where | How |
|---|---|
| Network | TLS with verification |
| Disk | LUKS, storage or cloud volume encryption |
| Backups and WAL archive | Encrypt separately |
| Selected fields | Application-level encryption |

Core PostgreSQL has no general transparent data-file encryption. Disk encryption does not protect against someone logged in to the running system.

---

# What to cover

<div class="grid grid-cols-2 gap-8">
<div>

- PGDATA and WAL
- Tablespaces and temp files
- Backups and WAL archives
- Replicas and staging

</div>
<div>

- Snapshots and dumps
- Sensitive logs

</div>
</div>

```bash
lsblk -f
findmnt
```

Do not encrypt a live filesystem without a migration and recovery plan.

---

# Keys

- Keep keys apart from the data; use a KMS, HSM or secret manager
- Define custody, rotation and recovery
- Test restores with the keys
- **Lost keys mean lost data**
- Field encryption affects search, indexes and sorting

---
layout: section
---

# 9. Audit logging

---

# Core logging

```ini
log_connections = on
log_disconnections = on
log_min_error_statement = error
log_lock_waits = on
log_statement = 'ddl'
```

- Statements can contain sensitive values
- 18+ also accepts a list of connection stages in `log_connections`

---

# Audit design

<div class="grid grid-cols-2 gap-8">
<div>

- Events and users in scope
- Detail and retention
- Destination and access

</div>
<div>

- Central, separate storage
- Time synchronization
- Review owner and incident process

</div>
</div>

Local logs are **not** tamper-proof: forward them.

---

# pgAudit setup

```ini
shared_preload_libraries = 'pgaudit'   # keep existing entries; restart
pgaudit.log = 'read, write, ddl, role'
pgaudit.log_catalog = off
```

```sql
CREATE EXTENSION pgaudit;
```

Install the build for your major version, for example `postgresql-16-pgaudit`.

---

# pgAudit output

```text
AUDIT: SESSION,2,1,WRITE,INSERT,,,insert into x values(1),<not logged>
AUDIT: SESSION,4,1,ROLE,ALTER ROLE,,,
       alter role app_login password <REDACTED>,<not logged>
```

- Classes: `read`, `write`, `function`, `role`, `ddl`, `misc`, `misc_set`
- Object audit logging uses `pgaudit.role`
- Watch volume; restrict log access; test what is and is not logged

---
layout: section
---

# 10. Review and monitoring

---

# Privileged roles

```sql
SELECT rolname, rolsuper, rolcreaterole, rolcreatedb,
       rolreplication, rolbypassrls, rolcanlogin
FROM pg_roles
WHERE rolsuper OR rolcreaterole OR rolcreatedb
   OR rolreplication OR rolbypassrls
ORDER BY rolname;
```

Every one needs an owner and a reason. Also review predefined roles such as `pg_execute_server_program`.

---
zoom: 0.95
---

# Table grants, including PUBLIC

```sql
SELECT c.oid::regclass AS table_name,
       coalesce(r.rolname, 'PUBLIC') AS grantee,
       a.privilege_type
FROM pg_class c
CROSS JOIN LATERAL aclexplode(c.relacl) a
LEFT JOIN pg_roles r ON r.oid = a.grantee
WHERE c.relkind IN ('r','p','v','m','f')
  AND c.relnamespace::regnamespace::text
      NOT IN ('pg_catalog', 'information_schema')
ORDER BY 1, 2, 3;
```

`role_table_grants` omits `PUBLIC` and hides grants between roles you do not belong to.

---

# Database and schema grants

```sql
SELECT datname, datacl FROM pg_database ORDER BY datname;

SELECT nspname, nspacl FROM pg_namespace
WHERE nspname NOT LIKE 'pg\_%' AND nspname <> 'information_schema';
```

An empty (NULL) ACL means **default** privileges, not none. Check column and function grants too.

---

# Configuration check

```sql
SELECT name, setting, source, pending_restart
FROM pg_settings
WHERE name IN ('ssl', 'password_encryption', 'log_connections',
  'log_disconnections', 'log_statement', 'shared_preload_libraries')
ORDER BY name;
```

Keep evidence: config snapshots, role and grant reports, certificate and patch inventory, approvals, findings.

---

# Monitor access

```sql
SELECT usename, datname, application_name, client_addr, state,
       count(*)
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3, 4, 5 ORDER BY count(*) DESC;
```

- New source addresses or application names
- Odd hours, unexpected DDL
- Failed logins are in the **logs**, not in this view

---
layout: section
---

# 11. Hardening and patching

---

# Host and network

<div class="grid grid-cols-2 gap-8">
<div>

## Host

- Dedicated OS account
- Protect PGDATA and keys
- Patch; remove unused services
- Firewall and restricted shell

</div>
<div>

## Network

- Listen only where needed
- Restrict port 5432
- No public exposure
- TLS; VPN or ZTNA
- Separate networks

</div>
</div>

---

# Configuration and roles

```sql
SHOW listen_addresses;  SHOW port;  SHOW ssl;
SHOW password_encryption;  SHOW shared_preload_libraries;
```

- No application superusers
- Restrict powerful attributes
- Remove dormant logins
- Only required extensions, from trusted sources

---

# SECURITY DEFINER

```sql
CREATE FUNCTION app.record_count() RETURNS bigint
LANGUAGE sql SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS 'SELECT count(*) FROM app.customer_records';

REVOKE EXECUTE ON FUNCTION app.record_count() FROM PUBLIC;
```

- Runs as its owner: use a minimal owner
- `EXECUTE` is granted to `PUBLIC` by default
- Fixed `search_path`, qualified names

---

# Backup hardening

- Encrypt; restrict the role and the repository
- Protect WAL archives
- Independent copies, tested restores
- Keys stored separately
- Monitor access and deletion

---

# Inventory

```sql
SELECT version();
SELECT extname, extversion FROM pg_extension ORDER BY 1;
```

```bash
apt list --installed | grep -E 'postgresql|libpq|openssl'   # Debian
rpm -qa | grep -E 'postgresql|libpq|openssl'                # RHEL
```

Also drivers, agents, images and cloud services.

---

# Patch process

1. Inventory
2. Match advisories
3. Assess exposure
4. Check compatibility
5. Test in staging
6. Confirm backups
7. Apply
8. Validate and record

---

# Prioritize

- Severity and exploitability, not the CVSS score alone
- Exposure and privileges needed
- Data sensitivity and availability impact
- Mitigations and support status
- Minor releases: routine updates; major: planned upgrade

Unsupported versions get no community security fixes.

---

# PostgreSQL 19 changes

- RADIUS support removed
- Warning after successful MD5 login (`md5_password_warnings`)
- Password expiry warnings (`password_expiration_warning_threshold`)
- Server-side SNI with `pg_hosts.conf`
- `pg_read_all_data` and `pg_write_all_data` cover large objects

[Release notes](https://www.postgresql.org/docs/current/release-19.html)

---
layout: section
---

# 12. Labs

---
zoom: 0.85
---

# Labs

| # | Lab | # | Lab |
|---|---|---|---|
| 1 | Architecture review | 10 | Row-level security |
| 2 | Authentication | 11 | Encryption design |
| 3 | SCRAM | 12 | Audit logging |
| 4 | LDAP | 13 | pgAudit |
| 5 | Certificates | 14 | Security audit |
| 6 | TLS verify-full | 15 | Access monitoring |
| 7 | Harden HBA | 16 | Hardening baseline |
| 8 | RBAC | 17 | Vulnerability exercise |
| 9 | Least privilege |  |  |

---

# Checklist

<div class="grid grid-cols-2 gap-8">
<div>

- No broad `trust`; sources restricted
- SCRAM and verified TLS
- No application superusers
- `PUBLIC` and default privileges reviewed
- RLS tested

</div>
<div>

- Backups and volumes encrypted
- Keys recoverable
- Audit logs forwarded
- Patches tracked
- Recovery path tested

</div>
</div>

---
layout: center
class: text-center
---

# Next: Module 14

## Maintenance and Administration

[PostgreSQL documentation](https://www.postgresql.org/docs/)
