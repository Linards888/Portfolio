'use client';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { useLang } from '@/context/LanguageContext';
import { projects } from '@/data/projects';

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <section className={styles.intro}>
        <div className={styles.introText}>
          <h1>
            {t('Es būvēju robotus.', 'I build robots.')}
          </h1>
          <p className={styles.lede}>
            {t(
              'Esmu Linards, skolēns no Rīgas. Projektēju detaļas Fusion 360, printēju tās, lieku kopā elektroniku un programmēju. Pašlaik mācos PCB dizainu un CNC frēzēšanu.',
              'I’m Linards, a student in Riga. I design parts in Fusion 360, print them, put the electronics together and write the code. Right now I’m learning PCB design and CNC milling.',
            )}
          </p>
          <p className={styles.result}>
            {t(
              'Mans antweight cīņu robots iekļuva Eiropas top 16 sacensībās RoboChallenge 2025.',
              'My antweight combat robot made the top 16 in Europe at RoboChallenge 2025.',
            )}
          </p>
          <p className={styles.actions}>
            <Link href="/projects" className="text-link">{t('Projekti', 'Projects')}</Link>
            <Link href="/resume" className="text-link">{t('CV', 'Resume')}</Link>
            <a href="mailto:Linardsbalodis2009@gmail.com" className="text-link">{t('Rakstīt e-pastu', 'Email me')}</a>
          </p>
        </div>
        <Image
          src="/Linards2.jpg"
          alt={t('Linards pie darbgalda ar klēpjdatoru un robotu', 'Linards at a workbench with a laptop and a robot')}
          width={731}
          height={705}
          sizes="(max-width: 760px) 100vw, 420px"
          className={styles.portrait}
          priority
        />
      </section>

      <section>
        <h2 className="section-title">{t('Projekti', 'Projects')}</h2>
        <ul className={styles.list}>
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/projects#${p.id}`} className={styles.row}>
                <div className={styles.thumb}>
                  <Image src={p.cover} alt="" fill sizes="(max-width: 760px) 30vw, 200px" />
                </div>
                <div className={styles.rowText}>
                  <h3>{t(p.title.lv, p.title.en)}</h3>
                  <p>{t(p.summary.lv, p.summary.en).split('. ')[0].replace(/\.$/, '')}.</p>
                  {(p.result || p.status) && (
                    <p className={styles.tag}>{t((p.result ?? p.status)!.lv, (p.result ?? p.status)!.en)}</p>
                  )}
                </div>
                <span className={styles.year}>{p.years}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
