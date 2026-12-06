import clockCollar from '../assets/images/pearl/clock-collar.svg'
import crownRail from '../assets/images/pearl/crown-rail.svg'
import crownStrip from '../assets/images/pearl/crown-strip.svg'
import foregroundSill from '../assets/images/pearl/foreground-sill.svg'
import headerLip from '../assets/images/pearl/header-lip.svg'
import leftGuide from '../assets/images/pearl/left-guide.svg'
import rightGuide from '../assets/images/pearl/right-guide.svg'
import sideRails from '../assets/images/pearl/side-rails.svg'
import sillStrip from '../assets/images/pearl/sill-strip.svg'
import './AppShell.css'

function FrameBeam({ artwork, strip, className }) {
  return (
    <div
      className={`frame-beam ${className}`}
      style={{ '--beam-artwork': `url("${artwork}")`, '--beam-strip': `url("${strip}")` }}
    >
      <span className="frame-beam__left" />
      <span className="frame-beam__extension" />
      <span className="frame-beam__centre" />
      <span className="frame-beam__extension" />
      <span className="frame-beam__right" />
    </div>
  )
}

export default function AppShell({ children, gate, transitioning }) {
  return (
    <div className="app-shell relative isolate overflow-hidden">
      <div className="app-shell__inner-lip absolute" aria-hidden="true" />
      <div className="app-shell__gasket absolute" aria-hidden="true" />

      <main className="app-shell__viewport absolute overflow-hidden" aria-label="Focus City" inert={transitioning}>
        {children}
      </main>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="frame-rail frame-rail--left" style={{ '--rail-artwork': `url("${sideRails}")` }} />
        <div className="frame-rail frame-rail--right" style={{ '--rail-artwork': `url("${sideRails}")` }} />
        {gate}
        <img className="frame-guide frame-guide--left" src={leftGuide} alt="" />
        <img className="frame-guide frame-guide--right" src={rightGuide} alt="" />
        <FrameBeam artwork={foregroundSill} strip={sillStrip} className="frame-sill" />
      </div>

      <header className="frame-header pointer-events-none absolute inset-x-0 top-0">
        <div aria-hidden="true">
          <FrameBeam artwork={crownRail} strip={crownStrip} className="frame-crown" />
          <FrameBeam artwork={headerLip} strip={sillStrip} className="frame-header-lip" />
          <img className="frame-collar" src={clockCollar} alt="" />
          <span className="frame-fasteners" />
          <span className="frame-collar-fasteners" />
        </div>
        <p className="frame-wordmark absolute whitespace-nowrap">Focus City</p>
      </header>
    </div>
  )
}
