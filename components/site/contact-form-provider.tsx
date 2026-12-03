"use client"

import { ReCaptchaProvider } from "next-recaptcha-v3"
import type { ReactNode } from "react"

/*
 * reCAPTCHA is only needed by the contact form, so its Google script loads
 * on the Contact page alone instead of on every page from the root layout.
 */
export default function ContactFormProvider({
  children
}: {
  children: ReactNode
}) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  if (!siteKey) return children
  return (
    <ReCaptchaProvider reCaptchaKey={siteKey}>{children}</ReCaptchaProvider>
  )
}
