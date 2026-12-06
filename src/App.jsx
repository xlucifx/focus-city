import { useCallback, useEffect, useState } from 'react'
import AppShell from './components/AppShell.jsx'
import LiftGate from './components/LiftGate.jsx'
import CityMapView from './views/CityMapView.jsx'
import WelcomeView from './views/WelcomeView.jsx'

const CLOSED_GATE_DELAY = 350

export default function App() {
  const [view, setView] = useState('welcome')
  const [gatePhase, setGatePhase] = useState('idle')

  function enterCity() {
    setGatePhase(phase => phase === 'idle' ? 'closing' : phase)
  }

  const finishGateTravel = useCallback(phase => {
    if (phase === 'closing') {
      setView('map')
      setGatePhase('closed')
    } else {
      setGatePhase('idle')
    }
  }, [])

  useEffect(() => {
    if (gatePhase !== 'closed') return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timeout = window.setTimeout(
      () => setGatePhase('opening'),
      reducedMotion ? 0 : CLOSED_GATE_DELAY,
    )
    return () => window.clearTimeout(timeout)
  }, [gatePhase])

  return (
    <AppShell
      transitioning={gatePhase !== 'idle'}
      gate={<LiftGate phase={gatePhase} onTravelComplete={finishGateTravel} />}
    >
      {view === 'welcome'
        ? <WelcomeView onEnter={enterCity} />
        : <CityMapView revealed={gatePhase === 'idle'} />}
    </AppShell>
  )
}
