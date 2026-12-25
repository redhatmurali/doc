
import styles from './styles.module.css';

export default function HomepageFeatures() {
  return (
    <section className={styles.experienceSection}>
      <div className="container">

        <div className={styles.experienceHeader}>
          <h2>Professional Experience</h2>

          <p>
            IT professional with 20+ years of experience across database
            engineering, Linux system administration and DevOps.
            Including 8 years specialising in database engineering,
            with expertise in PostgreSQL, MySQL and ClickHouse.
            Experienced in managing enterprise infrastructure,
            optimising system performance and building reliable,
            scalable technology environments.
          </p>
        </div>

        <div className={styles.experienceGrid}>

          <div className={styles.experienceItem}>
            <h3>Database Administration</h3>
            <ul>
              <li>PostgreSQL database administration, development and architecture.</li>
              <li>Advanced SQL, query optimisation and performance tuning.</li>
              <li>MySQL and ClickHouse database administration.</li>
              <li>Database replication, high availability and clustering.</li>
              <li>Multi-tenant database architecture and API integration.</li>
              <li>Database backup, recovery, migration and monitoring.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>Linux System Administration</h3>
            <ul>
              <li>Linux server administration and enterprise infrastructure management.</li>
              <li>Ubuntu, Debian, Red Hat and Linux server environments.</li>
              <li>System performance tuning, troubleshooting and hardening.</li>
              <li>Storage management, networking, DNS and server services.</li>
              <li>High availability and infrastructure reliability.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>DevOps &amp; Infrastructure Automation</h3>
            <ul>
              <li>Infrastructure automation using Ansible and Terraform.</li>
              <li>Containerisation and orchestration using Docker and Kubernetes.</li>
              <li>CI/CD pipelines and deployment automation.</li>
              <li>Infrastructure provisioning and configuration management.</li>
              <li>Application deployment and production operations.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>Monitoring, Security &amp; Reliability</h3>
            <ul>
              <li>Prometheus and Grafana monitoring platforms.</li>
              <li>Database and infrastructure observability.</li>
              <li>DNS infrastructure, DNSSEC, HAProxy and load balancing.</li>
              <li>Network security, monitoring and threat detection.</li>
              <li>Backup, disaster recovery and infrastructure reliability.</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
