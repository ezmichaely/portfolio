"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { designs } from '@/constants'
import styles from './project.module.css'

const DesignGallery = () => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active !== null && !dialog.open) dialog.showModal()
    if (active === null && dialog.open) dialog.close()
  }, [active])

  const step = (delta: number) => {
    setActive((current) =>
      current === null ? current : (current + delta + designs.length) % designs.length)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const current = active !== null ? designs[active] : null

  return (
    <div className={styles.gallery}>
      <div className="edge-top" />

      <div className={styles.galleryBody}>
        <div className={styles.galleryContent}>
          <div className={styles.galleryHead}>
            <div>
              <p className={styles.galleryKicker}>{'// graphics design'}</p>
              <h3 className={styles.galleryTitle}>Design Archive</h3>
            </div>
            <p className={styles.galleryNote}>
              Logos, posters, tarpaulins and apparel made for local brands, campaigns and events.
            </p>
          </div>

          <ul className={styles.masonry}>
            {designs.map((design, index) => (
              <li key={design.key}>
                <button type="button" onClick={() => setActive(index)}
                  className={`${styles.tile} clip-corner`}
                  aria-label={`View ${design.title}`}>
                  <Image src={design.src} alt={design.title} className={styles.tileImage}
                    placeholder="blur" sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" />
                  <span className={styles.tileOverlay}>
                    <span className={styles.tileTitle}>{design.title}</span>
                    <span className={styles.tileCategory}>{design.category}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="edge-bot" />

      <dialog ref={dialogRef} className={styles.lightbox}
        onClose={() => setActive(null)} onKeyDown={handleKeyDown}
        onClick={(e) => { if (e.target === e.currentTarget) setActive(null) }}
        aria-label={current ? current.title : 'Design preview'}>
        {current &&
          <div className={styles.lightboxInner}>
            <Image src={current.src} alt={current.title} className={styles.lightboxImage}
              placeholder="blur" sizes="(min-width: 1024px) 1024px, 100vw" />
            <div className={styles.lightboxBar}>
              <p className={styles.lightboxCaption}>
                <strong>{current.category}</strong>{current.title}
              </p>
              <div className={styles.lightboxControls}>
                <button type="button" className={styles.iconBtn} onClick={() => step(-1)} aria-label="Previous design">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className={styles.iconBtn} onClick={() => step(1)} aria-label="Next design">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
                <button type="button" className={styles.iconBtn} onClick={() => setActive(null)} aria-label="Close preview">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        }
      </dialog>
    </div>
  )
}

export default DesignGallery
