"use client"

import Image from "next/image"
import { useEffect, useRef, type ReactNode } from "react"

import RobotViewer from "@/components/home/robot-viewer"
import { loadMotion, prefersReducedMotion } from "@/components/motion/load"

/*
 * The home hero: one full screen, our copy on the left and the Worlds robot
 * CAD filling the right, over a darkened photo of our robot on the field,
 * with spec callouts like an engineering drawing.
 *
 * The whole screen stays put (position: sticky) for the next ~120vh of
 * scrolling while the robot turns half a turn, then its subsystems separate
 * with labels and come back together. Sticky rather than a JS pin, so no
 * spacer is inserted and nothing shifts when motion loads.
 *
 * The GLB is one mesh with no named parts, so the "exploded" pieces are our
 * own CAD renders of each subsystem. Under reduced motion the hero is a
 * normal, static first screen.
 */
const LAYERS = [
  {
    name: "Storage rollers",
    src: "/worlds/roller-stack.webp",
    w: 366,
    h: 291,
    to: { x: -1, y: -1 }
  },
  {
    name: "Shooter",
    src: "/worlds/shooter.webp",
    w: 424,
    h: 327,
    to: { x: 1, y: -1 }
  },
  {
    name: "Drivetrain",
    src: "/worlds/drivetrain.webp",
    w: 304,
    h: 265,
    to: { x: -1, y: 1 }
  },
  {
    name: "Intake",
    src: "/worlds/intake-front.webp",
    w: 440,
    h: 260,
    to: { x: 1, y: 1 }
  }
]

/* Real numbers from the Robot page, placed like drawing callouts. */
const CALLOUTS = [
  { text: "15.2″ × 14.5″ chassis", at: "tl" },
  { text: "2 × 6000 RPM steel flywheels", at: "tr" },
  { text: "2.5 s cycle, down from 8 s", at: "bl" },
  { text: "360° shoot-on-the-move turret", at: "br" }
]

export default function HeroExplode({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const spin = useRef(0)

  useEffect(() => {
    const node = stage.current
    if (!node || prefersReducedMotion()) return
    let revert: (() => void) | undefined
    let disposed = false

    void loadMotion().then(({ gsap }) => {
      if (disposed) return
      const ctx = gsap.context(() => {
        const cad = node.querySelector<HTMLElement>(".hero-cad")
        const model = node.querySelector(".hero-model")
        const copy = node.querySelector(".hero-copy")
        const callouts = gsap.utils.toArray<HTMLElement>(".callout", node)
        const layers = gsap.utils.toArray<HTMLElement>(".explode-layer", node)
        const labels = gsap.utils.toArray<HTMLElement>(".explode-label", node)
        const spread = () => ({
          x: (cad?.clientWidth ?? 600) * 0.3,
          y: (cad?.clientHeight ?? 500) * 0.28
        })
        gsap.set(layers, { opacity: 0, scale: 0.55, x: 0, y: 0 })
        gsap.set(labels, { opacity: 0 })

        gsap
          .timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: node.parentElement ?? node,
              start: "top 48px",
              end: () => `+=${window.innerHeight * 1.2}`,
              scrub: 0.6,
              invalidateOnRefresh: true
            }
          })
          .to(spin, { current: 1, duration: 3 })
          .to(copy, { opacity: 0.25, duration: 1.2 }, "<0.6")
          .to(callouts, { opacity: 0, duration: 0.8 }, "<")
          .to(model, { opacity: 0.12, scale: 0.88, duration: 1.4 }, ">-0.4")
          .to(
            layers,
            {
              opacity: 1,
              scale: 1,
              x: (i) => LAYERS[i].to.x * spread().x,
              y: (i) => LAYERS[i].to.y * spread().y,
              duration: 2,
              stagger: 0.12
            },
            "<"
          )
          .to(labels, { opacity: 1, duration: 0.8, stagger: 0.08 }, ">-0.6")
          .to({}, { duration: 1.2 })
          .to(labels, { opacity: 0, duration: 0.5 })
          .to(
            layers,
            { opacity: 0, scale: 0.55, x: 0, y: 0, duration: 1.6 },
            "<"
          )
          .to(model, { opacity: 1, scale: 1, duration: 1.4 }, "<0.3")
          .to([copy, ...callouts], { opacity: 1, duration: 1 }, "<0.4")
      }, node)
      revert = () => ctx.revert()
    })

    return () => {
      disposed = true
      revert?.()
    }
  }, [])

  return (
    <section className="hero-track">
      <div className="hero-stage" ref={stage}>
        {/* Our robot on the competition field, darkened and softened so
            the CAD model in front stays the focus. */}
        <div className="hero-bg" aria-hidden="true">
          <Image
            src="/activity/robot-header.jpg"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            // Blurred and darkened, so a small file looks the same.
            sizes="40vw"
            quality={50}
          />
        </div>
        <div className="hero-copy">{children}</div>
        <div className="hero-cad">
          <div className="hero-model">
            <RobotViewer spin={spin} />
          </div>
          <ul className="callouts" aria-label="Worlds robot specifications">
            {CALLOUTS.map((callout) => (
              <li
                className={`callout callout--${callout.at}`}
                key={callout.text}
              >
                {callout.text}
              </li>
            ))}
          </ul>
          <ul className="explode-layers" aria-label="Worlds robot subsystems">
            {LAYERS.map((layer) => (
              <li className="explode-layer" key={layer.name}>
                <Image
                  src={layer.src}
                  alt={`CAD render of the Worlds robot's ${layer.name.toLowerCase()}`}
                  width={layer.w}
                  height={layer.h}
                  sizes="220px"
                />
                <span className="explode-label">{layer.name}</span>
              </li>
            ))}
          </ul>
          <p className="hero-cad-tag" aria-hidden="true">
            WORLDS ROBOT · CAD · 2025–26
          </p>
        </div>
      </div>
    </section>
  )
}
