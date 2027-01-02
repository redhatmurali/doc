
import styles from './styles.module.css';

export default function HomepageFeatures() {
  return (
    <section className={styles.experienceSection}>
      <div className="container">

        <div className={styles.experienceHeader}>
          <h2>Database Administration</h2>

          <p>
            20+ years of IT experience, including 8+ years in
            database administration, specialising in PostgreSQL,
            MySQL, MariaDB and Microsoft SQL Server. Experienced
            in managing enterprise production databases,
            performance tuning, high availability, replication,
            backup, recovery and disaster recovery operations.
          </p>
        </div>

        <div className={styles.experienceGrid}>

          {/* 01. PostgreSQL Administration */}
          <div className={styles.experienceItem}>
            <h3>PostgreSQL Administration</h3>
            <ul>
              <li>PostgreSQL architecture, installation, configuration and cluster management.</li>
              <li>Advanced SQL, query execution plans, indexing and performance tuning.</li>
              <li>Streaming replication, logical replication and failover management.</li>
              <li>High availability, connection management and disaster recovery.</li>
              <li>pgBackRest, WAL archiving, Point-in-Time Recovery (PITR) and backup validation.</li>
              <li>Database monitoring, capacity planning and production troubleshooting.</li>
            </ul>
          </div>

          {/* 02. MySQL, MariaDB & SQL Server Administration */}
          <div className={styles.experienceItem}>
            <h3>MySQL, MariaDB &amp; SQL Server</h3>
            <ul>
              <li>MySQL and MariaDB database administration and performance tuning.</li>
              <li>Microsoft SQL Server administration and production database operations.</li>
              <li>Query optimisation, indexing and execution plan analysis.</li>
              <li>Database replication, high availability and recovery management.</li>
              <li>MySQL binary logs, SQL Server transaction logs and backup strategies.</li>
              <li>Database migration, maintenance, upgrades and change data capture.</li>
            </ul>
          </div>

          {/* 03. Database Replication & CDC */}
          <div className={styles.experienceItem}>
            <h3>Database Replication &amp; CDC</h3>
            <ul>
              <li>Apache Kafka architecture, brokers and distributed event streaming.</li>
              <li>Kafka Connect source and sink connectors.</li>
              <li>Debezium-based Change Data Capture (CDC).</li>
              <li>PostgreSQL logical decoding and MySQL binlog integration.</li>
              <li>SQL Server CDC and transaction log concepts.</li>
              <li>Real-time database change streaming and data integration.</li>
            </ul>
          </div>

          {/* 04. Cloud & Database Infrastructure */}
          <div className={styles.experienceItem}>
            <h3>Cloud &amp; Database Infrastructure</h3>
            <ul>
              <li>AWS and Microsoft Azure cloud infrastructure.</li>
              <li>Red Hat Enterprise Linux, Ubuntu and Debian administration.</li>
              <li>Database server deployment, configuration and infrastructure management.</li>
              <li>Ansible, Terraform and infrastructure automation.</li>
              <li>Prometheus, Grafana and database performance monitoring.</li>
              <li>Production database security, reliability and observability.</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
