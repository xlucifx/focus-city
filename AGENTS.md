# Focus City development instructions

Read [PROJECT.md](PROJECT.md) for product scope and architecture and [ROADMAP.md](ROADMAP.md) for the current stage. Keep changes within the requested stage. At the architecture stage, leave the existing starter application in place and defer design tokens, application components, and interface implementation.

## Technology and scope

- Use React, JavaScript (ES6+), JSX, Tailwind CSS, custom CSS where needed, Vite, ESLint, Node.js, npm, Git, and GitHub.
- Keep the project in JavaScript. Avoid TypeScript and Electron. Obtain explicit approval before adding dependencies, a backend, a database, or libraries for routing, global state, animation, or map rendering.
- Prefer built-in React features and native browser APIs. Keep components modular and reusable, with application logic separate from presentation.
- Use descriptive English names for files, variables, functions, and components. Keep the implementation simple enough for the project author to explain during the engineering thesis defence. Comment on decisions that are hard to infer from the code.
- Explain significant technical decisions and their implications. Obtain approval for changes to the agreed architecture.

## Design and verification

- Use the Figma prototype linked in [PROJECT.md](PROJECT.md) as the visual reference. Review its actual frames and interactions before finalising the component hierarchy. Use 1280 × 800 px as the reference viewport.
- Use Tailwind for standard styling and custom CSS for advanced effects. Preserve asset quality, accessibility, and responsive behaviour within the intended viewport range.
- Verify interface changes in Chromium and Firefox. Resize the same open page from narrow to wide and back without reloading.
- Preserve existing application behaviour unless the approved task calls for a change. Run `npm run lint` and `npm run build` to verify repository changes, and report any failures or configuration gaps.
- Commit or push only with explicit approval.
