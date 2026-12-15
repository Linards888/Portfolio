'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '@/context/LanguageContext';

export const NAV = [
  { href: '/projects', lv: 'Projekti', en: 'Projects' },
  { href: '/about',    lv: 'Par mani', en: 'About'    },
  { href: '/resume',   lv: 'CV',       en: 'Resume'   },
  { href: '/contact',  lv: 'Kontakti', en: 'Contact'  },
];

export default function NavLinks() {
  const pathname = usePathname();
  const { t } = useLang();
  return (
    <nav className="main-nav">
      {NAV.map((l) => (
        <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
          {t(l.lv, l.en)}
        </Link>
      ))}
    </nav>
  );
}
