import Image from "next/image"

import type { SeasonEvent } from "@/components/home/season"

/* At most six grid photos per event: they fill a 3-up or 2-up grid evenly. */
const gridPhotos = (event: SeasonEvent) => (event.photos ?? []).slice(0, 6)

/*
 * Each event is an open, full-width section: date, big headline, one
 * sentence, one large photo, then plain numbers and a photo grid. No cards,
 * no rail, no decoration; space does the separating. Every number is in the
 * HTML as its final value.
 */
export default function SeasonTimeline({
  events,
  next
}: {
  events: SeasonEvent[]
  next: { date?: string; title?: string }
}) {
  return (
    <div className="events">
      {events.map((event) => {
        const lead = event.lead ?? event.image
        const grid = gridPhotos(event)
        return (
          <section className="event" key={event.id} id={event.id}>
            <p className="event-date" data-reveal>
              {event.date} · {event.kind}
            </p>
            <h2 className="event-title" data-reveal>
              {event.title}
            </h2>
            <p className="event-body" data-reveal>
              {event.body}
            </p>

            {lead && (
              <div className="event-lead media media--16x9" data-reveal>
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 980px"
                  style={{ objectPosition: lead.position ?? "center" }}
                />
              </div>
            )}

            {(event.highlight || event.stats) && (
              <dl className="event-stats" data-reveal>
                {event.highlight && (
                  <div className="event-stat event-stat--hero">
                    <dt>
                      {event.highlight.label}
                      <span>{event.highlight.detail}</span>
                    </dt>
                    <dd className="num">{event.highlight.value}</dd>
                  </div>
                )}
                {event.stats?.map((stat) => (
                  <div className="event-stat" key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd className="num">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {event.findings && (
              <dl className="event-findings" data-reveal>
                {event.findings.map((row) => (
                  <div key={row.channel}>
                    <dt>{row.channel}</dt>
                    <dd>{row.result}</dd>
                  </div>
                ))}
              </dl>
            )}

            {grid.length > 0 && (
              <div
                className={`event-photos event-photos--${
                  grid.length % 3 === 0 ? 3 : 2
                }`}
                data-reveal
              >
                {grid.map((photo) => (
                  <div className="media media--4x3" key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 734px) 50vw, 320px"
                      style={{ objectPosition: photo.position ?? "center" }}
                    />
                  </div>
                ))}
              </div>
            )}
            {event.credit && <p className="event-credit">{event.credit}</p>}
          </section>
        )
      })}
      <section className="event" id="next">
        <p className="event-date" data-reveal>
          {next.date ?? "Next"}
        </p>
        <h2 className="event-title" data-reveal>
          {next.title ?? "Next event"}
        </h2>
        <p className="event-body" data-reveal>
          {next.title
            ? "We'll post what happened here afterwards."
            : "We'll add the next event after it happens."}
        </p>
      </section>
    </div>
  )
}
