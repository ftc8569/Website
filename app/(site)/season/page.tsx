import type { Metadata } from "next"

import {
  kickoffGallery,
  nextEvent,
  seasonEvents,
  seasonName,
  seasonYears
} from "@/components/home/season"
import PhotoGrid from "@/components/site/photo-grid"
import SeasonTimeline from "@/components/site/season-timeline"
import { LocalNav, PageHero, SectionHead } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Season",
  description:
    "Team 8569's 2026–27 BioBuzz season, event by event, from our kickoff talks to the Robot in 5 Weeks scrimmage."
}

export default function SeasonPage() {
  return (
    <main>
      <PageHero
        image="/season/ri5w-huddle.jpg"
        imagePosition="center 35%"
        eyebrow={`${seasonYears} season · ${seasonName}`}
        title="This season so far"
        sub="Every event, in order, with what happened."
      />
      <LocalNav
        title="Season"
        links={[
          { href: "#kickoff", label: "Sep 13" },
          { href: "#ri5w", label: "Oct 18" },
          { href: "#next", label: "Next" },
          { href: "#kickoff-photos", label: "Photos" }
        ]}
      />
      <section className="section tex-field-section">
        <div className="wrap">
          <SeasonTimeline events={seasonEvents} next={nextEvent} />
        </div>
      </section>

      <section id="kickoff-photos" className="section section--surface">
        <div className="wrap--media">
          <SectionHead
            eyebrow="Sep 13 · NCFTC kickoff"
            title="Kickoff photos"
            sub={`${kickoffGallery.length} photos from our talks at the 2026 kickoff. Tap one to see it larger.`}
          />
          <div data-reveal>
            <PhotoGrid photos={kickoffGallery} />
          </div>
        </div>
      </section>
    </main>
  )
}
