"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Mail } from 'lucide-react'
import { Button, buttonVariants } from '@/versions/v4/components/ui/button'
import { cn } from '@/versions/v4/lib/twMerge'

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
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <Link href={`mailto:${email}`}
        className={cn(buttonVariants(), 'break-all px-6 py-3 text-base tracking-wider sm:text-lg')}>
        <Mail size={20} aria-hidden="true" /> {email}
      </Link>
      <Button type="button" variant="outline" onClick={handleCopy}
        className="border-cyan/60 px-5 py-3 text-sm uppercase tracking-wider">
        {copied
          ? <><Check size={18} aria-hidden="true" /> Copied</>
          : <><Copy size={18} aria-hidden="true" /> Copy</>}
      </Button>
      <span className="sr-only" role="status">{copied ? 'Email copied to clipboard' : ''}</span>
    </div>
  )
}

export default CopyEmail
