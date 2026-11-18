import type { Metadata } from "next"
import Link from "next/link"

import SiteShell from "@/components/site/shell"
import { MoreLink } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false }
}

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main-content" tabIndex={-1}>
        <section className="not-found">
          <div className="wrap">
            <p className="eyebrow">404</p>
            <h1>We couldn&apos;t find that page.</h1>
            <p className="subhead">
              It may have moved when we rebuilt the site. Everything we have is
              one click from home.
            </p>
            <div className="actions">
              <Link className="btn" href="/">
                Back home
              </Link>
              <MoreLink href="/robot">See the robot</MoreLink>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
