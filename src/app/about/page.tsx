'use client';
import Image from 'next/image';
import styles from './about.module.css';
import { useLang } from '@/context/LanguageContext';

const results = [
  { year: '2025', lv: 'RoboChallenge, antweight klase: top 16 Eiropā', en: 'RoboChallenge, antweight class: top 16 in Europe' },
  { year: '2023', lv: 'LATA hakatons: 3. vieta ideju ģeneratorā', en: 'LATA hackathon: 3rd place, idea generator' },
];

const skills = [
  {
    lv: 'Mehānika', en: 'Mechanical',
    items: { lv: 'Fusion 360, detaļu projektēšana robotiem, prototipēšana, 3D printēšana, CNC un G-code pamati', en: 'Fusion 360, part design for robots, prototyping, 3D printing, CNC and G-code basics' },
  },
  {
    lv: 'Elektronika', en: 'Electronics',
    items: { lv: 'sensoru un motoru pieslēgšana, robotu vadības sistēmas, PCB dizains (mācos)', en: 'wiring sensors and motors, robot control systems, PCB design (learning)' },
  },
  {
    lv: 'Programmēšana', en: 'Programming',
    items: { lv: 'robotu vadības loģika, mikrokontrolieri, web izstrādes pamati, Git un GitHub', en: 'robot control logic, microcontrollers, web development basics, Git and GitHub' },
  },
  {
    lv: 'Darbnīcā', en: 'In the workshop',
    items: { lv: 'testēšana sacensību apstākļos, kļūdu meklēšana, darbs ar instrumentiem un iekārtām', en: 'testing under competition conditions, debugging, working with tools and machines' },
  },
];

export default function About() {
  const { t } = useLang();
  return (
    <>
      <div className={styles.top}>
        <div>
          <header className="page-head">
            <h1>{t('Par mani', 'About')}</h1>
          </header>
          <div className={`prose ${styles.bio}`}>
            <p>
              {t(
                'Esmu Linards Balodis, skolēns no Rīgas. Mani interesē robotika, elektronika, programmēšana un mehānisko konstrukciju izstrāde.',
                'I’m Linards Balodis, a student in Riga. I’m into robotics, electronics, programming and mechanical design.',
              )}
            </p>
            <p>
              {t(
                'Man patīk idejas uzbūvēt līdz galam: no pirmās skices un 3D modeļa līdz detaļu izgatavošanai, elektronikas savienošanai, programmēšanai un testēšanai īstos apstākļos.',
                'I like taking an idea all the way: from the first sketch and 3D model to making the parts, wiring the electronics, writing the code and testing it for real.',
              )}
            </p>
            <p>
              {t(
                'Robotikā man patīk tas, ka vienā projektā satiekas mehānika, elektronika, sensori un vadības loģika. Pašlaik mācos PCB dizainu, CNC frēzēšanu un robotu vadības sistēmas.',
                'What I like about robotics is that mechanics, electronics, sensors and control logic all meet in one project. Right now I’m learning PCB design, CNC milling and robot control systems.',
              )}
            </p>
          </div>
        </div>
        <Image src="/Linards1.jpg" alt="Linards Balodis" width={1569} height={1600} sizes="(max-width: 760px) 100vw, 360px" className={styles.photo} priority />
      </div>

      <section id="results" className={styles.section}>
        <h2 className="section-title">{t('Rezultāti', 'Results')}</h2>
        <ul className={styles.table}>
          {results.map((r) => (
            <li key={r.en}><span className={styles.year}>{r.year}</span><span>{t(r.lv, r.en)}</span></li>
          ))}
        </ul>
      </section>

      <section id="skills" className={styles.section}>
        <h2 className="section-title">{t('Prasmes', 'Skills')}</h2>
        <ul className={styles.table}>
          {skills.map((s) => (
            <li key={s.en}><span className={styles.key}>{t(s.lv, s.en)}</span><span>{t(s.items.lv, s.items.en)}</span></li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className="section-title">{t('Darbnīcā un sacensībās', 'Workshop and competitions')}</h2>
        <div className={styles.gallery}>
          {[
            { src: '/img3.jpg', lv: 'Komandas galds sacensību laikā', en: 'Our team’s table at a competition' },
            { src: '/freze.jpg', lv: 'CNC frēze', en: 'The CNC router' },
            { src: '/img2.jpg', lv: 'Braukšanas simulators', en: 'The driving simulator' },
            { src: '/LATA_preview.jpg', lv: 'LATA hakatons, 2023', en: 'LATA hackathon, 2023' },
          ].map((item) => (
            <figure key={item.src}>
              <div className={styles.imgBox}>
                <Image src={item.src} alt={t(item.lv, item.en)} fill sizes="(max-width: 760px) 100vw, 520px" />
              </div>
              <figcaption>{t(item.lv, item.en)}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
