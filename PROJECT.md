# Focus City

Focus City is an engineering thesis web application designed to support concentration through immersive urban settings, interactive navigation, ambient audio, and timed focus sessions.

The high-fidelity prototype uses a layered mechanical housing, side rails, animated gates, retractable panels, and an interactive city map. The reference viewport is **1280 × 800 px**. [Figma prototype](https://www.figma.com/design/awKE1ntk1LJPD32omerLT5/Focus-City-High-fidelity-mockup?node-id=0-1)

The source repository is hosted on GitHub. [Focus City repository](https://github.com/xlucifx/focus-city)

## Approved technology

- React with JavaScript (ES6+) and JSX for rendering and state.
- Tailwind CSS for standard styling and custom CSS for advanced visual effects.
- Vite for development and production builds, ESLint for static checks, and Node.js and npm for tooling and package management.
- Git and GitHub for version control and repository hosting.

Prefer native browser APIs and built-in React features. A backend, database, or dedicated library for routing, global state, animation, or map rendering requires explicit approval, as does any new dependency. TypeScript and Electron are outside the approved stack.

## Planned functionality

- A welcome screen leading to the city map.
- An interactive city map with panning, zooming, location markers, and location preview panels.
- Immersive views for individual locations, with animated mechanical gates between views.
- A retractable session control panel with count-up and Pomodoro modes and controls to start and end a focus session.
- Ambient audio playback and controls.

Data persistence, user progress tracking, and other additions will be evaluated in later stages.

## Proposed architecture

`App` is the application entry component. The proposed `AppShell` provides the shared mechanical housing across views, with `Header`, `SideRails`, and `LiftGate` as potential structural components.

The housing adapts to the full browser viewport. The header and sill repeat straight SVG strips to prevent Firefox paint gaps during resizing. The side rails extend vertically, and the illuminated guides stay centred on their sides. Native CSS keeps corners, fasteners, and lighting details proportional with limited uniform scaling. The city map and location panoramas render independently inside the housing.

| Area | Candidate components |
| --- | --- |
| Views | `WelcomeView`, `CityMapView`, `LocationView` |
| Map and location previews | `CityMap`, `LocationMarker`, `MapLegend`, `LocationDrawer` |
| Session controls | `SessionDock`, `ModeSelector`, `FocusTimer` |

Review the Figma frames and prototype interactions before finalising component boundaries and ownership of navigation, audio, and session state. Keep reusable stateful logic in hooks when it needs to be shared and keep location definitions separate from rendering.

| Path | Responsibility |
| --- | --- |
| `src/assets/images/`, `src/assets/audio/` | Images and audio |
| `src/components/` | Shared housing and reusable interface components |
| `src/views/` | Application views |
| `src/data/` | Location definitions and application configuration |

Add directories when the code or assets need them. See [ROADMAP.md](ROADMAP.md) for implementation status.
