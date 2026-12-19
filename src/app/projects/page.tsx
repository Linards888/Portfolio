'use client';

import Image from 'next/image';
import styles from './projects.module.css';
import { useLang } from '@/context/LanguageContext';
import { projects } from '@/data/projects';
import ModelViewer from '@/components/ModelViewer';

export default function Projects() {
  const { t } = useLang();

  return (
    <>
      <header className="page-head">
        <h1>{t('Projekti', 'Projects')}</h1>
        <p>
          {t(
            'Roboti, rīki un viss pārējais, ko esmu projektējis un uzbūvējis. 3D modeļus var pagriezt ar peli vai pirkstu.',
            'Robots, tools and everything else I have designed and built. You can turn the 3D models with a mouse or a finger.',
          )}
        </p>
      </header>

      {projects.map((p) => {
        const tag = p.result ?? p.status;
        return (
          <article key={p.id} id={p.id} className={styles.project}>
            <header className={styles.head}>
              <h2>{t(p.title.lv, p.title.en)}</h2>
              {tag && <p className={p.result ? styles.result : styles.status}>{t(tag.lv, tag.en)}</p>}
            </header>

            <div className={styles.body}>
              <div className="prose">
                <p>{t(p.summary.lv, p.summary.en)}</p>
                <p>{t(p.role.lv, p.role.en)}</p>
                <p className={styles.learned}>
                  <span>{t('Ko iemācījos', 'What I learned')}</span>
                  {t(p.learned.lv, p.learned.en)}
                </p>
              </div>

              <dl className={styles.facts}>
                <div><dt>{t('Gadi', 'Years')}</dt><dd>{p.years.endsWith('–') ? `${p.years} ${t('tagad', 'now')}` : p.years}</dd></div>
                <div><dt>{t('Rīki', 'Tools')}</dt><dd>{p.tools.join(', ')}</dd></div>
                {p.links.length > 0 && (
                  <div>
                    <dt>{t('Saites', 'Links')}</dt>
                    <dd>
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">
                          {l.label}
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {(p.models?.length || p.images.length > 0) && (
              <div className={`${styles.media} ${(p.models?.length ?? 0) + p.images.length === 1 ? styles.one : ''}`}>
                {p.models?.map((m) => (
                  <ModelViewer key={m.file} file={m.file} label={t(m.label.lv, m.label.en)} />
                ))}
                {p.images.map((img) => (
                  <figure key={img.src} className={styles.photo}>
                    <div className={styles.photoBox}>
                      <Image src={img.src} alt={t(img.alt.lv, img.alt.en)} fill sizes="(max-width: 760px) 100vw, 540px" />
                    </div>
                    <figcaption>{t(img.alt.lv, img.alt.en)}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            {p.pcb && p.pcb.images.length > 0 && (
              <section className={styles.pcb} aria-labelledby={`${p.id}-pcb`}>
                <h3 id={`${p.id}-pcb`}>
                  {t('Elektronika', 'Electronics')}: {p.pcb.name}
                </h3>
                <div className={styles.pcbText}>
                  {p.pcb.summary.map((para) => <p key={para.en}>{t(para.lv, para.en)}</p>)}
                </div>

                {p.pcb.boards && (
                  <table className={styles.boards}>
                    <thead>
                      <tr>
                        <th scope="col">{t('Plate', 'Board')}</th>
                        <th scope="col">{t('Izmērs', 'Size')}</th>
                        <th scope="col">{t('Slāņi', 'Layers')}</th>
                        <th scope="col">{t('Kas uz tās', 'What’s on it')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.pcb.boards.map((b) => (
                        <tr key={b.name.en}>
                          <th scope="row">{t(b.name.lv, b.name.en)}</th>
                          <td>{b.size}</td>
                          <td>{b.layers}<span className={styles.unit}> {t('slāņi', 'layers')}</span></td>
                          <td>{t(b.contents.lv, b.contents.en)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <div className={styles.pcbImages}>
                  {p.pcb.images.map((img) => (
                    <figure key={img.src} className={styles.photo}>
                      <div className={`${styles.photoBox} ${styles.contain}`}>
                        <Image src={img.src} alt={t(img.alt.lv, img.alt.en)} fill sizes="(max-width: 760px) 50vw, 340px" />
                      </div>
                      <figcaption>{t(img.alt.lv, img.alt.en)}</figcaption>
                    </figure>
                  ))}
                </div>

                {p.pcb.files && (
                  <p className={styles.files}>
                    {p.pcb.files.map((f) => (
                      <a key={f.href} href={f.href} download className="text-link">{t(f.label.lv, f.label.en)}</a>
                    ))}
                  </p>
                )}
              </section>
            )}
          </article>
        );
      })}
    </>
  );
}
