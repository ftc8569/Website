"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

import {
  getLenis,
  loadMotion,
  prefersReducedMotion
} from "@/components/motion/load"

/*
 * "Inside the robot": the section stays on screen (CSS sticky) while you
 * scroll, and each Worlds subsystem pops up in the middle one at a time:
 * the current render settles back and fades as the next one rises in from
 * below with its name and what it does. Only one part is ever on screen,
 * so nothing overlaps. Dots show where you are.
 *
 * The dots jump straight to any part and "Skip" jumps past the section,
 * so nobody has to scroll through all of it.
 *
 * Only transform and opacity animate. The stacked layout is plain CSS from
 * the first paint, so loading the motion code never moves anything. Under
 * reduced motion the parts are a plain grid instead.
 */
export type Part = {
  name: string
  detail: string
  src: string
  w: number
  h: number
}

export default function PartsReveal({ parts }: { parts: Part[] }) {
  const root = useRef<HTMLElement>(null)
  /* Scroll position (px) for each part, filled in once motion loads. */
  const stops = useRef<number[]>([])

  const scrollToY = (y: number) => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y, { duration: 1 })
    else window.scrollTo({ top: y, behavior: "smooth" })
  }
  const jumpTo = (i: number) => {
    const y = stops.current[i]
    if (y !== undefined) scrollToY(y)
  }
  const skip = () => {
    const node = root.current
    if (!node) return
    scrollToY(node.getBoundingClientRect().bottom + window.scrollY - 48)
  }

  useEffect(() => {
    const node = root.current
    if (!node || prefersReducedMotion()) return
    let revert: (() => void) | undefined
    let disposed = false

    void loadMotion().then(({ gsap }) => {
      if (disposed) return
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>(".part", node)
        const dots = gsap.utils.toArray<HTMLElement>(".parts-dots button", node)
        gsap.set(items, { autoAlpha: 0, y: 60, scale: 0.86 })
        gsap.set(items[0], { autoAlpha: 1, y: 0, scale: 1 })

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            onRefresh: (self) => {
              /* Part i is fully in at timeline time i + 0.3. */
              const total = self.animation?.duration() ?? 1
              stops.current = items.map(
                (_, i) =>
                  self.start +
                  ((i === 0 ? 0 : i + 0.3) / total) * (self.end - self.start)
              )
            },
            onUpdate: (self) => {
              const total = self.animation?.duration() ?? 1
              const active = Math.min(
                items.length - 1,
                Math.max(0, Math.floor(self.progress * total + 0.2))
              )
              dots.forEach((dot, i) => {
                dot.toggleAttribute("data-active", i === active)
                if (i === active) dot.setAttribute("aria-current", "step")
                else dot.removeAttribute("aria-current")
              })
            }
          }
        })
        items.forEach((item, i) => {
          if (i === 0) return
          const at = i - 0.5
          tl.to(
            items[i - 1],
            {
              autoAlpha: 0,
              y: -40,
              scale: 0.92,
              duration: 0.35,
              ease: "power2.in"
            },
            at
          )
          const img = item.querySelector(".part-media")
          const copy = item.querySelector(".part-copy")
          tl.set(item, { autoAlpha: 1, y: 0, scale: 1 }, at + 0.3)
          tl.fromTo(
            img,
            { autoAlpha: 0, y: 80, scale: 0.8 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              ease: "back.out(1.4)"
            },
            at + 0.3
          )
          tl.fromTo(
            copy,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.35 },
            at + 0.42
          )
        })
        tl.to({}, { duration: 0.5 })
      }, node)
      revert = () => ctx.revert()
    })

    return () => {
      disposed = true
      revert?.()
    }
  }, [])

  return (
    <section
      className="parts"
      ref={root}
      style={{ ["--parts" as string]: parts.length }}
      aria-labelledby="parts-title"
    >
      <div className="parts-stage">
        <header className="parts-head">
          <p className="eyebrow">Worlds robot · 2025–26</p>
          <h2 id="parts-title" className="headline">
            Inside the robot.
          </h2>
        </header>
        <ol className="parts-list">
          {parts.map((part) => (
            <li className="part" key={part.name}>
              <div className="part-media">
                <Image
                  src={part.src}
                  alt={`CAD render of the ${part.name.toLowerCase()}`}
                  width={part.w}
                  height={part.h}
                  sizes="(max-width: 834px) 80vw, 560px"
                  style={{ maxWidth: Math.round(part.w * 1.2) }}
                />
              </div>
              <div className="part-copy">
                <h3>{part.name}</h3>
                <p className="body">{part.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <nav className="parts-nav" aria-label="Jump to a part">
          <ol className="parts-dots">
            {parts.map((part, i) => (
              <li key={part.name}>
                <button
                  type="button"
                  aria-label={part.name}
                  data-active={i === 0 ? "" : undefined}
                  onClick={() => jumpTo(i)}
                />
              </li>
            ))}
          </ol>
          <button type="button" className="parts-skip" onClick={skip}>
            Skip
          </button>
        </nav>
      </div>
    </section>
  )
}
