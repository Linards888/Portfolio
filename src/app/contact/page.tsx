'use client';
import styles from './contact.module.css';
import { useLang } from '@/context/LanguageContext';

const contacts = [
  { label: { lv: 'E-pasts', en: 'Email' }, value: 'Linardsbalodis2009@gmail.com', href: 'mailto:Linardsbalodis2009@gmail.com', external: false },
  { label: { lv: 'LinkedIn', en: 'LinkedIn' }, value: 'Linards Balodis', href: 'https://www.linkedin.com/in/linards-balodis-689b912bb/', external: true },
  { label: { lv: 'GitHub', en: 'GitHub' }, value: 'Linards888', href: 'https://github.com/Linards888', external: true },
];

export default function Contact() {
  const { t } = useLang();
  return (
    <>
      <header className="page-head">
        <h1>{t('Kontakti', 'Contact')}</h1>
        <p>
          {t(
            'Raksti, ja gribi uzzināt vairāk par kādu projektu, sadarboties vai runāt par sacensībām. Parasti atbildu dienas laikā.',
            'Write if you want to know more about a project, work together or talk about competitions. I usually reply within a day.',
          )}
        </p>
      </header>
      <ul className={styles.list}>
        {contacts.map((c) => (
          <li key={c.href}>
            <a
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className={styles.link}
            >
              <span className={styles.label}>{t(c.label.lv, c.label.en)}</span>
              <span className={styles.value}>{c.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
