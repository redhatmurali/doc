---
theme: default
title: PostgreSQL Database Fundamentals

style: |
  /* =====================================
     GLOBAL SLIDE APPEARANCE
  ===================================== */

  .slidev-page {
    background: #ffffff !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
  }

  .slidev-layout {
    box-sizing: border-box;
    padding: 48px 64px;
    color: #26364a;
    background:
      radial-gradient(
        circle at 95% 5%,
        rgba(219, 239, 255, 0.38),
        transparent 30%
      ),
      linear-gradient(
        145deg,
        #ffffff 0%,
        #f8fbff 100%
      );
    font-family: Arial, Helvetica, sans-serif;
    font-size: 21px;
    line-height: 1.45;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
  }

  /* =====================================
     HEADINGS
  ===================================== */

  h1 {
    color: #123d68;
    font-size: 43px;
    font-weight: 700;
    line-height: 1.15;
    border-bottom: 2px solid #dceaf5;
    padding-bottom: 12px;
    margin-bottom: 26px;
  }

  h2 {
    color: #145b91;
    font-size: 33px;
    font-weight: 650;
    margin-bottom: 18px;
  }

  h3 {
    color: #2878ad;
    font-size: 25px;
    font-weight: 600;
  }

  strong {
    color: #0878c9;
  }

  /* =====================================
     LISTS
  ===================================== */

  ul, ol {
    padding-left: 28px;
  }

  li {
    margin-bottom: 9px;
  }

  li::marker {
    color: #1685ce;
  }

  /* =====================================
     CODE BLOCKS
  ===================================== */

  pre {
    background: #172b42 !important;
    color: #eaf4ff !important;
    border: 1px solid #263f59;
    border-radius: 9px;
    padding: 18px 20px;
    font-size: 16px;
    line-height: 1.5;
    box-shadow: none;
  }

  code {
    background: #edf5fc;
    color: #07569b;
    padding: 3px 6px;
    border-radius: 4px;
  }

  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }

  /* =====================================
     QUOTATIONS
  ===================================== */

  blockquote {
    border-left: 3px solid #9fc9e8;
    background: #f2f8fd;
    border-radius: 0 7px 7px 0;
    padding: 14px 20px;
    color: #34465a;
  }

  /* =====================================
     TABLES
  ===================================== */

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 17px;
  }

  th {
    background: #eaf4fc;
    color: #145b91;
    font-weight: 650;
  }

  th, td {
    border: 1px solid #e1eaf2;
    padding: 10px 13px;
    text-align: left;
  }

  tr:nth-child(even) td {
    background: #f8fbfe;
  }

  /* =====================================
     SLIDE NUMBER
  ===================================== */

  .slidev-page::after {
    color: #7891a8;
    font-size: 13px;
  }

  /* =====================================
     PRESENTATION COMPONENTS
  ===================================== */

  .lead {
    justify-content: center;
    text-align: center;
  }

  .lead h1 {
    border: none;
    font-size: 58px;
  }

  .subtitle {
    color: #64809a;
    font-size: 24px;
  }

  .columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    align-items: stretch;
  }

  .card {
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid #e3edf5;
    border-radius: 9px;
    padding: 17px 20px;
  }

  .card h3 {
    margin-top: 0;
  }

  .accent {
    color: #0878c9;
    font-weight: 700;
  }

  .small {
    font-size: 16px;
    color: #64809a;
  }

  .result {
    background: #eff7fd;
    border: 1px solid #d8e9f6;
    border-radius: 8px;
    padding: 15px;
    color: #07569b;
    text-align: center;
    font-weight: 700;
  }
---


<!-- SLIDE 01 -->

<!-- _class: lead -->

# Database Fundamentals

<div class="subtitle">Database Engineering & Administration</div>

<br>

**Technical Learning Series**

Architecture · Internals · Performance · Reliability

---

<!-- SLIDE 02 -->

# Presentation Overview

## What we will explore

<div class="columns">
<div>

<h3>Database Architecture</h3>

<ul>
<li>Client applications</li>
<li>Server processes</li>
<li>Memory management</li>
<li>Storage engine</li>
</ul>

</div>
<div>

<h3>Database Operations</h3>

<ul>
<li>Query processing</li>
<li>Transaction management</li>
<li>WAL and recovery</li>
<li>Replication</li>
</ul>

</div>
</div>

---

<!-- SLIDE 03 -->

<!-- _class: lead -->

# 01 — Database Architecture

<div class="subtitle">Understanding how PostgreSQL works internally</div>

---

<!-- SLIDE 04 -->

# PostgreSQL Server Components

## Core architecture

PostgreSQL uses cooperating server processes and shared memory structures.

- **Postmaster:** Main server process.
- **Backend:** Handles individual client sessions.
- **Background writer:** Writes dirty buffers.
- **Checkpointer:** Performs checkpoint operations.
- **WAL writer:** Writes WAL buffers to storage.

> Architecture knowledge helps DBAs diagnose performance and reliability problems.

---

<!-- SLIDE 05 -->

# PostgreSQL Memory Architecture

<div class="columns">

<div class="card">

<h3>Shared Memory</h3>

<ul>
<li>Shared buffers</li>
<li>WAL buffers</li>
<li>Lock tables</li>
<li>Process information</li>
<li>Other shared structures</li>
</ul>

</div>

<div class="card">

<h3>Backend-local Memory</h3>

<ul>
<li>Work memory</li>
<li>Maintenance work memory</li>
<li>Temporary execution memory</li>
<li>Session-specific structures</li>
</ul>

</div>

</div>

<p class="small">Memory allocation depends on workload, configuration and concurrent sessions.</p>

---

<!-- SLIDE 06 -->

# SQL Code Example

## Creating a PostgreSQL table

```sql
CREATE TABLE customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY
        PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_customers_created
ON customers (created_at);
```

**Important considerations**

- Primary key provides row identity.
- Unique constraints enforce data integrity.
- Indexes support selected query patterns.

---

<!-- SLIDE 07 -->

# Understanding Query Execution

## Inspecting an execution plan

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT customer_id, customer_name
FROM customers
WHERE email = 'user@example.com';
```

### What should a DBA inspect?

1. Execution plan nodes.
2. Actual versus estimated rows.
3. Execution time.
4. Shared buffer hits and reads.

---

<!-- SLIDE 08 -->

# PostgreSQL Memory Parameters

| Parameter | Purpose | Scope |
|---|---|---|
| shared_buffers | Shared cache | Server |
| work_mem | Query operations | Operation |
| maintenance_work_mem | Maintenance | Operation |
| wal_buffers | WAL buffering | Server |
| temp_buffers | Temporary tables | Session |

> DBA note: work_mem is not a fixed per-server allocation. Multiple operations and sessions can consume it.

---

<!-- SLIDE 09 -->

# Simplified PostgreSQL Architecture

<div class="card">

<div style="text-align:center">

<h3>CLIENT APPLICATIONS</h3>

<p>Web Apps · APIs · BI · Administration</p>

<p>↓</p>

<h3>CONNECTION HANDLING</h3>

<p>↓</p>

<h3>BACKEND PROCESS</h3>

<p>↓</p>

<h3>QUERY PROCESSING</h3>

</div>

<div class="columns">

<div class="card">
<h3>Shared Buffers</h3>
<p>Data pages in memory</p>
<p>↓</p>
<p>Data files</p>
</div>

<div class="card">
<h3>WAL Buffers</h3>
<p>Write-ahead log records</p>
<p>↓</p>
<p>WAL files</p>
</div>

</div>

</div>

<p class="small">Conceptual architecture illustration, not a complete process-level diagram.</p>

---

<!-- SLIDE 10 -->

# Database Transaction Lifecycle

<div class="columns">

<div class="card">

<h3>01 — Transaction</h3>

<ol>
<li>Client submits SQL.</li>
<li>Backend executes query.</li>
<li>Data pages are modified in memory.</li>
<li>WAL records are generated.</li>
<li>Transaction commits.</li>
</ol>

</div>

<div class="card">

<h3>02 — Persistence</h3>

<ol>
<li>WAL is flushed as required.</li>
<li>Dirty pages remain buffered.</li>
<li>Background processes write pages.</li>
<li>Checkpoints establish recovery points.</li>
<li>Recovery uses WAL after failures.</li>
</ol>

</div>

</div>

---

<!-- SLIDE 11 — IMPROVED MATHEMATICAL LAYOUT -->

# Database Performance

## Measuring transaction throughput

<div class="card">

<h3>Transactions Per Second (TPS)</h3>

$$
TPS = \frac{\text{Completed Transactions}}{\text{Elapsed Seconds}}
$$

</div>

<br>

<div class="columns">

<div class="card">

<h3>Input</h3>

<p class="accent" style="font-size:36px">120,000</p>

<p>Completed transactions</p>

</div>

<div class="card">

<h3>Measurement Period</h3>

<p class="accent" style="font-size:36px">60 seconds</p>

<p>Elapsed time</p>

</div>

</div>

<br>

<div class="result">

<p>CALCULATED THROUGHPUT</p>

$$
TPS = \frac{120000}{60} = 2000
$$

<p>2,000 transactions per second</p>

</div>

---

<!-- SLIDE 12 -->

# Important DBA Principle

> A high cache hit ratio does not automatically mean a database is performing well.

## What else should you examine?

- Query latency
- Disk I/O
- Lock contention
- CPU utilization
- Execution plans
- Workload characteristics

---

<!-- SLIDE 13 — IMPROVED FOUR-CARD LAYOUT -->

# PostgreSQL Core Areas

## Four pillars of database engineering

<div class="columns">

<div class="card">

<h3>01. Storage</h3>

<ul>
<li>Heap pages</li>
<li>Indexes</li>
<li>Tablespaces</li>
<li>TOAST</li>
</ul>

</div>

<div class="card">

<h3>02. Transactions</h3>

<ul>
<li>MVCC</li>
<li>Locks</li>
<li>Isolation</li>
<li>Commit</li>
</ul>

</div>

</div>

<br>

<div class="columns">

<div class="card">

<h3>03. Reliability</h3>

<ul>
<li>WAL</li>
<li>Checkpoints</li>
<li>Recovery</li>
<li>Backups</li>
</ul>

</div>

<div class="card">

<h3>04. Performance</h3>

<ul>
<li>Query planner</li>
<li>Statistics</li>
<li>Vacuum</li>
<li>Index tuning</li>
</ul>

</div>

</div>

---

<!-- SLIDE 14 -->

# Database Maintenance Lifecycle

<div class="columns">

<div class="card">

<h3>01 — Monitor</h3>

<p>Observe database health and workload.</p>

<h3>02 — Analyze</h3>

<p>Identify bottlenecks and abnormal activity.</p>

<h3>03 — Optimize</h3>

<p>Tune queries, indexes and configuration.</p>

</div>

<div class="card">

<h3>04 — Validate</h3>

<p>Test changes and measure improvements.</p>

<h3>05 — Review</h3>

<p>Document results and monitor regressions.</p>

</div>

</div>

---

<!-- SLIDE 15 -->

# PostgreSQL Configuration

## Example configuration settings

```ini
# Memory
shared_buffers = 4GB
work_mem = 16MB

# WAL
wal_level = replica
max_wal_senders = 10

# Monitoring
track_activities = on
track_io_timing = on
```

<p class="small">Illustrative settings only. Values must be sized for the actual server and workload.</p>

---

<!-- SLIDE 16 — IMPROVED IMAGE LAYOUT -->



# Visual Architecture

## PostgreSQL Database Internals

Understand how PostgreSQL works:

- Client connections
- Server processes
- Shared memory
- Query processing
- Storage and WAL

**Architecture is the foundation of database performance.**

---

<!-- SLIDE 17 -->

<!-- _class: lead -->

# Summary & Conclusion

<div class="subtitle">Understanding architecture is the foundation of database engineering.</div>

<br>

**PostgreSQL Learning Portal**

Architecture · SQL · Administration · Performance

---

<!-- SLIDE 18 -->

<!-- _class: lead -->

# Thank You

## Questions & Discussion

<div class="subtitle">PostgreSQL Database Engineering</div>

<br>

Learn · Practice · Optimize

