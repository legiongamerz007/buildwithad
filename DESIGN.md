# BuildWithAD design notes

Updated Dec 2026.

- **Look:** builder's yellow, ink and white. Projects bring the rest of the colour: each one has a `band` colour that also fills the top of its page.
- **Type:** Familjen Grotesk, normal width. Never stretch it. Big titles, short text.
- **Motion:** real gameplay and app clips, the moving strip on Home, before and after lines drawn on scroll, project images that grow into their page. One "Pause motion" switch controls the loops and respects reduced motion.
- **Projects:** everything on /work comes from `src/data/projects.js`.
- **Tokens and components:** `src/index.css`
- **Pages:** `/`, `/work` (filters use `?show=games`), `/work/:slug`, `/experience`, `/services`, `/about`, `/contact`

## Voice

- First person, plain words, like Adeel talking. No agency language.
- The hero speaks to employers and clients: I lead teams, I still build.
- Only claims that can be checked in the project. Say when something is a demo or in progress.
- Interview Savvy is shown with the client's permission. Never link the before/after list to a client.
- ARVO work: shown with permission, always as team work. Screenshots use demo data only, never real students, staff or live systems.
- Link only to client stores that still open.
