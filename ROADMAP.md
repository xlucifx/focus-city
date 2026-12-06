# Focus City implementation roadmap

**Current stage** — 8.1 City map artwork integration. The temporary City map remains in use while the original artwork is pending.

| Stage | Progress |
| --- | --- |
| 1. Visual design analysis and Figma access verification | Figma MCP access verified. Reviewed the Welcome and City map frames, both closed gate frames, the Enter and lift gate components, and their prototype interactions. Detailed review of the remaining screens is pending. |
| 2. Development environment preparation | Verified Node.js 24.11.0, npm 11.7.0, and Git 2.47.1 for Windows. The Vite development server served the application entry page with HTTP 200. |
| 3. Project initialisation and Tailwind CSS configuration | The React/JSX starter, Vite, and ESLint are working. Tailwind's Vite plugin compiles the theme and utilities imported by the global stylesheet. |
| 4. GitHub repository configuration | Verified the GitHub repository and its default branch, `main`. The workspace opened clean on `main` at `f1adb2f`, matching the local `origin/main` reference. |
| 5. Application architecture development | Development instructions, product scope, the proposed component hierarchy, and directory scaffolding are ready for review. Finalise the hierarchy after the Figma review. |
| 6. Design system implementation | Approved. Shared Pearl tokens are in `src/index.css`. |
| 7. Primary interface structure implementation | 7.1 adaptive mechanical frame, 7.2 mechanical Enter button, 7.3 Welcome screen, 7.4 lift gate, and 7.5 Welcome-to-map transition approved. |
| 8. Interactive city map implementation | Pending. Implement pan, zoom, location markers, and previews. |
| 9. Animation and interaction implementation | Pending for location transitions and retractable panels. The Welcome-to-map gate sequence is implemented in Stage 7.5. |
| 10. Functional logic implementation | Pending. Add count-up and Pomodoro sessions, session lifecycle controls, and ambient audio. |
| 11. Testing and optimisation | Pending for the application. Check prototype fidelity, accessibility, responsive behaviour, and session and audio interactions. |
| 12. Application deployment | Pending. |

## Repository checks

- `npm ls --depth=0` completed successfully. Installed versions include React and React DOM 19.3.1, Vite 8.4.1, the Vite React plugin 6.3.1, Tailwind CSS and its Vite plugin 4.3.5, and ESLint 10.16.0.
- `npm run lint` and `npm run build` passed against the current Vite starter.
- Stage 7.2–7.3 passed lint, build, and the Git whitespace check. Chromium verification covered 1280 × 800, 1366 × 768, 1920 × 1080, and 3440 × 1440, including pointer and keyboard interaction.
- Stage 7.4–7.5 passed lint, build, and the Git whitespace check. Chromium verified gate coverage at the same four sizes, along with keyboard focus, rapid activation, reduced motion, and canceled transitions.
- Repeating SVG strips fixed the Firefox gaps in the header and sill. Verified live resizing and resizing during the gate transition in Chromium and Firefox.
