
import styles from './styles.module.css';

export default function HomepageFeatures() {
  return (
    <section className={styles.experienceSection}>
      <div className="container">

        <div className={styles.experienceHeader}>
          <h2>Professional Experience</h2>


<p>
  I design, implement and manage reliable database platforms
  and enterprise infrastructure, with a focus on performance,
  scalability, automation and security. My work combines
  database engineering, Linux systems, DevOps practices,
  networking and infrastructure reliability.
</p>

        </div>

        <div className={styles.experienceGrid}>

          <div className={styles.experienceItem}>
            <h3>Database Engineering</h3>
            <ul>
              <li>PostgreSQL database administration and development.</li>
              <li>Database performance optimization, replication and high availability.</li>
              <li>MySQL and ClickHouse database technologies.</li>
              <li>Multi-tenant database architecture and API integration.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>DevOps &amp; Infrastructure Automation</h3>
            <ul>
              <li>Linux server administration and infrastructure management.</li>
              <li>Infrastructure automation using Ansible and Terraform.</li>
              <li>Containerization and orchestration using Docker and Kubernetes.</li>
              <li>CI/CD workflows and deployment automation.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>Monitoring &amp; Reliability</h3>
            <ul>
              <li>Prometheus and Grafana monitoring platforms.</li>
              <li>Database and infrastructure observability.</li>
              <li>DNS infrastructure, HAProxy and load balancing.</li>
              <li>Backup, recovery and infrastructure reliability.</li>
            </ul>
          </div>

          <div className={styles.experienceItem}>
            <h3>Cybersecurity &amp; Networking</h3>
            <ul>
              <li>Enterprise network and infrastructure security.</li>
              <li>DNSSEC, network monitoring and security architecture.</li>
              <li>Security monitoring, threat detection and incident response.</li>
              <li>Secure infrastructure design and management.</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
