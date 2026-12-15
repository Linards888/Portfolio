'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useLang } from '@/context/LanguageContext';
import { NAV } from './NavLinks';
import styles from './MobileNav.module.css';

const links = [{ href: '/', lv: 'Sākums', en: 'Home' }, ...NAV];

export default function MobileNav() {
  const pathname = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        className={styles.burger}
        onClick={() => setOpen((o) => !o)}
        aria-label={t('Izvēlne', 'Menu')}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <span className={`${styles.bar} ${open ? styles.b1 : ''}`} />
        <span className={`${styles.bar} ${open ? styles.b2 : ''}`} />
      </button>

      <div className={`${styles.scrim} ${open ? styles.scrimOpen : ''}`} onClick={() => setOpen(false)} aria-hidden />

      <nav id="mobile-menu" className={`${styles.sheet} ${open ? styles.sheetOpen : ''}`} aria-hidden={!open}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            tabIndex={open ? 0 : -1}
            className={styles.link}
            aria-current={pathname === l.href ? 'page' : undefined}
          >
            {t(l.lv, l.en)}
          </Link>
        ))}
      </nav>
    </>
  );
}
