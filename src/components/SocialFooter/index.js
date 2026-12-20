
import styles from './styles.module.css';

export default function SocialFooter() {
  return (
    <footer className={styles.socialFooter}>
      <div className={styles.divider}></div>

      <div className={styles.socialLinks}>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919100490004"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.socialIcon} ${styles.whatsapp}`}
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.8-3.4-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1 2.1.9 2.9 1 4 .8.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/>
          </svg>
        </a>

        {/* Telegram */}
        <a
          href="https://t.me/YOUR_CHANNEL"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.socialIcon} ${styles.telegram}`}
          aria-label="Telegram"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.8 3.2 18.5 20c-.2 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.5l-4.9-1.5c-1.1-.3-1.1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.3 1.2Z"/>
          </svg>
        </a>

        {/* Email */}
        <a
          href="mailto:murali.pgsql@gmail.com"
          className={`${styles.socialIcon} ${styles.email}`}
          aria-label="Email"
        >
          <svg viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="1.8"
               strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 7 9-7"/>
          </svg>
        </a>

      </div>
    </footer>
  );
}
