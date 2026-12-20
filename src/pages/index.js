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

            <h2>Database &amp; DevOps Engineer</h2>

            <p>
              Database and DevOps Engineer with 20+ years of IT
              experience in PostgreSQL, MySQL, ClickHouse,
              Linux administration and database performance engineering.
            </p>

            <p>
              Experienced in infrastructure automation, Ansible,
              Terraform, Docker, Kubernetes, CI/CD, cloud infrastructure,
              networking, cybersecurity and monitoring.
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
      description="Database and DevOps Engineering">

      <HomepageHeader />

      <main>
        <HomepageFeatures />
      </main>

      {/* WhatsApp, YouTube and Telegram */}
      <SocialFooter />

    </Layout>
  );
}

