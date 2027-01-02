import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import SocialFooter from '@site/src/components/SocialFooter';
import styles from './index.module.css';

function HomepageHeader() {
  const profileImage = useBaseUrl('/img/murali-profile.jpg');

  return (
    <header className={styles.profileHero}>
      <div className="container">
        <div className={styles.profileLayout}>

          <div className={styles.profileImage}>
            <img
              src={profileImage}
              alt="Murali Krishna K - Senior Database Administrator"
            />
          </div>

          <div className={styles.profileContent}>

            <div className={styles.profileIntro}>
              HELLO, I'M
            </div>

            <h1>Murali Krishna K</h1>

            <h2>
              Senior Database Administrator (DBA) |
              PostgreSQL | MySQL | SQL Server
            </h2>

            <p>
Specialising in PostgreSQL, MySQL and Microsoft SQL Server, with expertise in enterprise database architecture, production operations, performance optimisation, high availability, replication, backup and disaster recovery.            </p>

            <p>
              Experienced in Apache Kafka, Debezium CDC, AWS,
              Microsoft Azure, Linux infrastructure and database
              observability, supporting reliable, secure and scalable
              enterprise database environments.
            </p>

          </div>

        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Senior Database Administrator (DBA)"
      description="Murali Krishna K - Senior Database Administrator and Database Engineer specialising in PostgreSQL, MySQL, MariaDB and Microsoft SQL Server, with expertise in performance engineering, high availability, replication, backup, disaster recovery, Kafka, Debezium CDC and cloud infrastructure. 20+ years of IT experience."
    >
      <HomepageHeader />

      <main>
        <HomepageFeatures />
      </main>

      <SocialFooter />
    </Layout>
  );
}