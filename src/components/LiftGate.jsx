import { useLayoutEffect, useRef } from 'react'
import gateArtwork from '../assets/images/pearl/lift-gate.svg'
import './LiftGate.css'

export default function LiftGate({ phase, onTravelComplete }) {
  const panel = useRef(null)

  useLayoutEffect(() => {
    if (phase !== 'closing' && phase !== 'opening') return

    // The browser reports completion and cancellation of the CSS transition.
    // With motion disabled there may be no transition to wait for.
    const travel = panel.current.getAnimations()
      .find(animation => animation.transitionProperty === 'transform')
    let active = true
    function finish() {
      if (active) onTravelComplete(phase)
    }
    (travel?.finished ?? Promise.resolve()).then(finish, finish)
    return () => { active = false }
  }, [phase, onTravelComplete])

  return (
    <div
      className="lift-gate absolute"
      data-phase={phase}
      ref={panel}
      style={{ '--gate-artwork': `url("${gateArtwork}")` }}
    />
  )
}
