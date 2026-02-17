import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DESIGNS } from '../designConfig'
import { downloadGreeting } from '../utils/downloadGreeting'
import styles from './DesignPage.module.css'

export default function DesignPage() {
  const { designId } = useParams()
  const navigate = useNavigate()
  const design = DESIGNS.find((d) => d.id === designId)

  const [name, setName] = useState('')

  if (!design) {
    return (
      <div className={styles.wrapper}>
        <p>التصميم غير موجود.</p>
        <button type="button" onClick={() => navigate('/')}>
          العودة إلى القائمة
        </button>
      </div>
    )
  }

  const handleDownload = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    downloadGreeting(design.imageUrl, trimmed, design.namePosition)
  }

  return (
    <div className={styles.wrapper}>
      <button type="button" className={styles.back} onClick={() => navigate('/')}>
        ← العودة إلى التصاميم
      </button>

      <div className={styles.previewWrap}>
        <img
          src={design.imageUrl}
          alt={design.label}
          className={styles.previewImage}
        />
      </div>

      <div className={styles.form}>
        <label htmlFor="name" className={styles.label}>
          اسمك
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="أدخل اسمك"
          className={styles.input}
          maxLength={60}
        />
        <button
          type="button"
          className={styles.downloadBtn}
          onClick={handleDownload}
          disabled={!name.trim()}
        >
          تحميل التهنئة
        </button>
      </div>
    </div>
  )
}
