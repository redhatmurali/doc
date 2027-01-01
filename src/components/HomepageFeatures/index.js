
import styles from './styles.module.css';

export default function HomepageFeatures() {
  return (
    <section className={styles.experienceSection}>
      <div className="container">

        <div className={styles.experienceHeader}>
          <h2>Database Administration &amp; Engineering</h2>

          <p>
            20+ years of IT experience, including 8 years in database
            administration and engineering, specialising in PostgreSQL,
            MySQL and Microsoft SQL Server. Experienced in managing
            production databases, optimising performance, implementing
            high availability and delivering reliable backup, recovery
            and disaster recovery solutions.
          </p>
        </div>

        <div className={styles.experienceGrid}>

          {/* 01. PostgreSQL Engineering */}
          <div className={styles.experienceItem}>
            <h3>PostgreSQL Engineering</h3>
            <ul>
              <li>PostgreSQL architecture, installation, configuration and lifecycle management.</li>
              <li>Advanced SQL, query execution plans, indexing and performance optimisation.</li>
              <li>Streaming replication, logical replication and failover management.</li>
              <li>High availability, cluster management and disaster recovery.</li>
              <li>pgBackRest, WAL archiving, PITR and backup validation.</li>
              <li>Database observability, capacity planning and production troubleshooting.</li>
            </ul>
          </div>

          {/* 02. MySQL & SQL Server */}
          <div className={styles.experienceItem}>
            <h3>MySQL, MariaDB &amp; SQL Server</h3>
            <ul>
              <li>MySQL and MariaDB administration and performance management.</li>
              <li>Microsoft SQL Server administration and database operations.</li>
              <li>Query optimisation, indexing and execution plan analysis.</li>
              <li>Replication, high availability and database recovery.</li>
              <li>MySQL binary logs, SQL Server transaction logs and backup strategies.</li>
              <li>Database migration, maintenance and change data capture.</li>
            </ul>
          </div>

          {/* 03. Kafka & CDC */}
          <div className={styles.experienceItem}>
            <h3>Kafka &amp; Change Data Capture</h3>
            <ul>
              <li>Apache Kafka architecture, brokers and distributed event streaming.</li>
              <li>Kafka Connect, source and sink connectors.</li>
              <li>Debezium-based Change Data Capture (CDC).</li>
              <li>PostgreSQL logical decoding and MySQL binlog integration.</li>
              <li>SQL Server CDC and transaction log concepts.</li>
              <li>Real-time data pipelines and event-driven integration.</li>
            </ul>
          </div>

          {/* 04. Cloud & Infrastructure */}
          <div className={styles.experienceItem}>
            <h3>Cloud &amp; Infrastructure</h3>
            <ul>
              <li>AWS and Microsoft Azure cloud infrastructure.</li>
              <li>Red Hat Enterprise Linux, Ubuntu and Debian administration.</li>
              <li>Database infrastructure deployment, automation and configuration management.</li>
              <li>Ansible, Terraform and infrastructure provisioning.</li>
              <li>Prometheus, Grafana and database performance monitoring.</li>
              <li>Production infrastructure reliability, security and observability.</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
