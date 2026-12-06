import { useEffect, useRef } from 'react'

export default function CityMapView({ revealed }) {
  const heading = useRef(null)

  useEffect(() => {
    if (revealed) heading.current.focus({ preventScroll: true })
  }, [revealed])

  return <h1 className="sr-only" ref={heading} tabIndex={-1}>City map</h1>
}
