'use client';
import Image from 'next/image';
import styles from './resume.module.css';
import { useLang } from '@/context/LanguageContext';

export default function Resume() {
  const { lang, t } = useLang();
  const code = lang === 'lv' ? 'LV' : 'EN';

  return (
    <>
      <header className={`page-head ${styles.head}`}>
        <h1>{t('CV', 'Resume')}</h1>
        <p className={styles.downloads}>
          <a href={`/Linards_Balodis_CV_${code}.pdf`} download className="text-link">
            {t('Lejupielādēt PDF', 'Download PDF')}
          </a>
          <a href={`/Linards_Balodis_CV_${code === 'LV' ? 'EN' : 'LV'}.pdf`} download className="text-link">
            {t('Angļu valodā (PDF)', 'In Latvian (PDF)')}
          </a>
        </p>
      </header>

      <div className={styles.sheet}>
        <Image
          key={lang}
          src={lang === 'lv' ? '/cv_lv.png' : '/cv_en.png'}
          alt={t('Linarda Baloža CV', 'Linards Balodis resume')}
          width={2040}
          height={2640}
          sizes="(max-width: 860px) 100vw, 820px"
          className={styles.img}
          priority
        />
      </div>
    </>
  );
}
