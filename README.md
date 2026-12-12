# Odinboard — Admin Dashboard

A responsive admin dashboard built as the final CSS Grid project in [The Odin Project](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-admin-dashboard)'s Intermediate HTML and CSS course.

![Odinboard dashboard preview](assets/preview-desktop.png)

## Features

- **Grid-first layout** — a two-column app shell, nested grids for the sidebar, header, project cards, announcements, and trending panel.
- **Responsive by design** — full sidebar on wide screens, an icon rail below 1240px, an off-canvas drawer below 900px, and a single-column layout on phones.
- **Light and dark themes** — follows the operating system by default, remembers a manual choice, and switches without a flash on reload.
- **Live project search** — filters cards by title, description, or tag, updates the project count, announces results to screen readers, and includes an empty state. Press `⌘K` / `Ctrl K` to focus the search box.
- **Small dashboard interactions** — star projects, open the notification popover, mark notifications as read, and navigate the sidebar.
- **Accessible foundations** — semantic landmarks, a skip link, visible focus states, labelled icon-only controls, reduced-motion support, and WCAG AA color contrast (verified with axe).

<details>
<summary>Dark theme preview</summary>

![Odinboard dashboard in dark mode](assets/preview-dark.png)

</details>

<details>
<summary>Mobile layout preview</summary>

<img src="assets/preview-mobile.png" width="320" alt="Odinboard dashboard on a mobile screen" />

</details>

## Built with

- Semantic HTML5
- CSS Grid (layout at every level), custom properties, and media queries
- Vanilla JavaScript — no frameworks or build step
- [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts
- SVG icons from [Material Design Icons](https://pictogrammers.com/library/mdi/) (inlined as a sprite)

## Run locally

There is no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project structure

```text
.
├── index.html                  # Markup + inline SVG icon sprite
├── styles.css                  # Tokens, layout, components, themes, breakpoints
├── app.js                      # Theme, search, stars, notifications, sidebar
├── assets/
│   ├── icons/                  # Downloaded Material Design Icons (SVGs)
│   └── reference/              # Original project design file
└── README.md
```

## What I practiced

- Building a full dashboard from a design reference with CSS Grid.
- Nesting grid containers and mixing `fr`, `minmax()`, `auto-fill`, and fixed tracks.
- Designing with custom properties and supporting light/dark themes.
- Responsive layout patterns: icon rail, sticky sidebar, off-canvas navigation.
- Progressive enhancement with small, dependency-free JavaScript interactions.
- Checking the result with automated layout, interaction, and accessibility tests.

## Credits

- **Project brief & design reference:** [The Odin Project](https://www.theodinproject.com/) — Intermediate HTML and CSS, Admin Dashboard.
- **Icons:** [Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers, used under the [Pictogrammers Free License](assets/icons/LICENSE).
- **Typeface:** [Inter](https://rsms.me/inter/) by Rasmus Andersson, licensed under the SIL Open Font License.

---

Built for learning. Not affiliated with The Odin Project.
