import { NOTABLE_CREDITS } from '../data/credits'
import styles from './CreditsBlock.module.css'

export default function CreditsBlock() {
  return (
    <div className={styles.block}>
      <ul className={styles.list}>
        {NOTABLE_CREDITS.map(({ id, artist, project, role, year, spotify }) => (
          <li key={id} className={styles.item}>
            <a href={spotify} target="_blank" rel="noopener noreferrer" className={styles.link}>
              <span className={styles.artist}>{artist}</span>
              <span className={styles.project}>{project}</span>
              {year ? <span className={styles.year}>{year}</span> : null}
              <span className={styles.role}>{role}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.label}>P=producer E=engineer M=mixer</p>
    </div>
  )
}
