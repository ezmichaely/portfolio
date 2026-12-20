"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Mail } from 'lucide-react'
import styles from './contact.module.css'

const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={styles.emailRow}>
      <Link href={`mailto:${email}`} className={`${styles.emailBtn} clip-btn`}>
        <Mail size={20} aria-hidden="true" /> {email}
      </Link>
      <button type="button" onClick={handleCopy} className={`${styles.copyBtn} clip-btn`}>
        {copied
          ? <><Check size={18} aria-hidden="true" /> Copied</>
          : <><Copy size={18} aria-hidden="true" /> Copy</>}
      </button>
      <span className="sr-only" role="status">{copied ? 'Email copied to clipboard' : ''}</span>
    </div>
  )
}

export default CopyEmail
