"use client";

import { useState, type FormEvent } from "react";
import { TbSend } from "react-icons/tb";
import { buttonVariants } from "@/versions/v1/components/ui/button";
import { Input } from "@/versions/v1/components/ui/input";
import { Label } from "@/versions/v1/components/ui/label";
import { Textarea } from "@/versions/v1/components/ui/textarea";

const EMAIL = "ezmichaely@gmail.com";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/** v1 has no backend: the form validates locally and hands the message to the visitor's email app. */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Please tell me your name.";
    if (!email) nextErrors.email = "Please add an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "That email address does not look right.";
    if (message.length < 10) nextErrors.message = "A little more detail, please (at least 10 characters).";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n- ${name}\n${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="w-full rounded-2xl border-2 border-blues-light bg-accent p-5 shadow-xl sm:p-8 lg:w-1/2">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Juan Dela Cruz"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name && (
              <p id="contact-name-error" className="font-inter text-sm font-medium text-red-800">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
            {errors.email && (
              <p id="contact-email-error" className="font-inter text-sm font-medium text-red-800">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Tell me about your project, timeline and goals..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="font-inter text-sm font-medium text-red-800">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className={buttonVariants({ variant: "submit" })}>
          <TbSend aria-hidden="true" className="text-xl" />
          Send me a message
        </button>

        <p aria-live="polite" className="text-center font-inter text-sm text-mirage-dark/80">
          {sent
            ? "Your email app should open with the message ready to send."
            : "This opens your email app with the message ready to send."}
        </p>

        <p className="text-center font-inter text-sm text-mirage-dark/80">
          Prefer email?{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-blues-dark underline-offset-2 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-dark focus-visible:ring-offset-2 focus-visible:ring-offset-accent"
          >
            {EMAIL}
          </a>
        </p>
      </form>
    </div>
  );
}
