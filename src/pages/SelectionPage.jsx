import { useNavigate } from 'react-router-dom'
import { DESIGNS } from '../designConfig'
import styles from './SelectionPage.module.css'

export default function SelectionPage() {
  const navigate = useNavigate()

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>اختر تصميم التهنئة</h1>
      <p className={styles.subtitle}>اختر واحداً لتخصيصه باسمك</p>
      <div className={styles.grid}>
        {DESIGNS.map((design) => (
          <button
            key={design.id}
            type="button"
            className={styles.card}
            onClick={() => navigate(`/design/${design.id}`)}
          >
            <img
              src={design.imageUrl}
              alt={design.label}
              className={styles.thumbnail}
            />
            <span className={styles.label}>{design.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
