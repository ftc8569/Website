import type { ReactNode } from "react"

import RobotViewer from "@/components/home/robot-viewer"

/*
 * Home hero: the Worlds robot as a live 3D model in the middle of the first
 * screen. Drag to turn it, pinch (or Ctrl/Cmd + scroll, or the buttons) to
 * zoom, Shift-drag to move it, double-click or the reset button to recenter.
 * The poster is the first frame and stays if WebGL or the model is not
 * available. Copy sits above the model, actions and numbers below.
 */
export default function CadHero({
  head,
  foot
}: {
  head: ReactNode
  foot: ReactNode
}) {
  return (
    <section className="cad-hero">
      <div className="cad-hero-head">{head}</div>
      <div className="cad-hero-model">
        <RobotViewer />
      </div>
      <div className="cad-hero-foot">{foot}</div>
    </section>
  )
}
