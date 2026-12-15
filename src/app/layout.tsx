import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { LanguageProvider } from '@/context/LanguageContext';
import LangToggle from '@/components/LangToggle';
import MobileNav from '@/components/MobileNav';
import NavLinks from '@/components/NavLinks';

export const metadata: Metadata = {
  title: 'Linards Balodis',
  description: 'Combat robots, folkrace robots and other things I design and build. Riga, Latvia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lv">
      <body>
        <LanguageProvider>
          <header className="site-header">
            <div className="header-inner">
              <Link href="/" className="logo">Linards Balodis</Link>
              <NavLinks />
              <LangToggle />
              <MobileNav />
            </div>
          </header>
          <main className="main-content">{children}</main>
          <footer className="site-footer">
            <span className="spacer">© {new Date().getFullYear()} Linards Balodis</span>
            <a href="mailto:Linardsbalodis2009@gmail.com">Email</a>
            <a href="https://github.com/Linards888" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/linards-balodis-689b912bb/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
