
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import SocialFooter from '@site/src/components/SocialFooter';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={styles.profileHero}>
      <div className="container">
        <div className={styles.profileLayout}>

          <div className={styles.profileImage}>
            <img
              src={useBaseUrl('/img/murali-profile.jpg')}
              alt="Murali Krishna K"
            />
          </div>

          <div className={styles.profileContent}>
            <h1>Murali Krishna K</h1>

            <h2>
              Database Administrator (DBA) | PostgreSQL | MySQL | ClickHouse
            </h2>

            <p>
              Database Administrator (DBA) with 8 years of database
              administration experience and 20+ years of overall IT experience.
              Specialising in PostgreSQL, MySQL and ClickHouse, with expertise
              in database architecture, performance tuning, replication,
              high availability, backup and recovery.
            </p>

            <p>
              Additional experience in Linux system administration,
              DevOps, infrastructure automation, monitoring and
              enterprise technology operations.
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
      title="Home"
      description="Murali Krishna K - Database Engineer specialising in PostgreSQL, MySQL and ClickHouse, with 20+ years of IT experience."
    >
      <HomepageHeader />

      <main>
        <HomepageFeatures />
      </main>

      <SocialFooter />
    </Layout>
  );
}
