"use client"

import { useState, type FormEvent } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Send } from "lucide-react"
import { contactEmail } from "@/versions/v2/constants/contact"
import { Input } from "@/versions/v2/components/ui/input"
import { Label } from "@/versions/v2/components/ui/label"
import { Textarea } from "@/versions/v2/components/ui/textarea"

type Field = "name" | "email" | "message"
type Errors = Partial<Record<Field, string>>

const fieldIds: Record<Field, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
}

const fieldOrder: Field[] = ["name", "email", "message"]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ContactForm = () => {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const reduceMotion = useReducedMotion()

  const clearError = (field: Field) =>
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    const nextErrors: Errors = {}
    if (name.length < 2) nextErrors.name = "Please tell me your name."
    if (!email) nextErrors.email = "Please add an email address."
    else if (!emailPattern.test(email))
      nextErrors.email = "That email address doesn't look right."
    if (message.length < 10)
      nextErrors.message = "A little more detail, please (at least 10 characters)."

    setErrors(nextErrors)
    setSent(false)

    const firstInvalid = fieldOrder.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(fieldIds[firstInvalid])?.focus()
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n- ${name}\n${email}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="h-full w-full border-2 border-darkBlue/20 bg-lightWhite p-5 shadow-[8px_8px_0_0_#FCEE0A] sm:p-8">
      <h3 className="font-robotoSlab text-xl font-bold uppercase tracking-wide text-darkBlue sm:text-2xl">
        Send a message
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-moon/70">
        Fill this in and I&apos;ll get back to you. Submitting opens your email app with
        the message ready to send.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor={fieldIds.name}>Name</Label>
            <Input
              id={fieldIds.name}
              name="name"
              autoComplete="name"
              placeholder="Juan Dela Cruz"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={() => clearError("name")}
            />
            {errors.name && (
              <motion.p
                id="contact-name-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium text-red-700"
              >
                {errors.name}
              </motion.p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={fieldIds.email}>Email</Label>
            <Input
              id={fieldIds.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              onChange={() => clearError("email")}
            />
            {errors.email && (
              <motion.p
                id="contact-email-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium text-red-700"
              >
                {errors.email}
              </motion.p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={fieldIds.message}>Message</Label>
          <Textarea
            id={fieldIds.message}
            name="message"
            rows={5}
            placeholder="Tell me about your project, timeline and goals..."
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            onChange={() => clearError("message")}
          />
          {errors.message && (
            <motion.p
              id="contact-message-error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium text-red-700"
            >
              {errors.message}
            </motion.p>
          )}
        </div>

        <motion.button
          type="submit"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="inline-flex w-full items-center justify-center gap-2 border-2 border-darkBlue bg-sun px-6 py-3 font-robotoSlab text-sm font-bold uppercase tracking-widest text-moon transition-colors hover:bg-darkBlue hover:text-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlue focus-visible:ring-offset-2 focus-visible:ring-offset-lightWhite disabled:pointer-events-none disabled:opacity-60"
        >
          <Send size={18} aria-hidden="true" />
          Send message
        </motion.button>

        <p role="status" className="min-h-[1.25rem] text-center text-sm font-medium text-darkBlue">
          {sent && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block"
            >
              Your email app should open with your message ready to send.
            </motion.span>
          )}
        </p>
      </form>
    </div>
  )
}

export default ContactForm
