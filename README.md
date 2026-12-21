# Iron Forge — Gym Landing Page

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Live demo:** <https://gym-web-iron-forge.vercel.app>

Single-page website for **Iron Forge**, a fitness center. It presents the gym's facilities, trainers, membership plans and location, and turns visitors into leads by sending their sign-up request straight to the gym's WhatsApp.

The site is written in plain HTML, CSS and JavaScript — no framework and no build step. A small Express server is included for running it locally, and it deploys to Vercel as a static site.

## Sections

| Section | What it shows |
| --- | --- |
| **Inicio** (Hero) | Looping background video, headline, call-to-action buttons and four animated stats (members, trainers, years, hours). |
| **Instalaciones** | Horizontal carousel of 7 areas: weights, cardio, group classes, functional zone, pool, food area and lockers. |
| **Entrenadores** | Cards for 4 certified trainers with their specialty and bio. |
| **Planes** | 3 memberships — Monthly ($549/mo), Semiannual ($449/mo, featured) and Annual ($379/mo) — with what each one includes. |
| **Ubicación** | Embedded Google Map plus address, opening hours and contact details. |
| **Contacto** (Footer) | Brand info, social links, quick navigation and contact data. |

## Features

- **WhatsApp lead form** — Every "Únete ahora" / "Elegir plan" button opens a modal form (name, phone, email, plan, preferred trainer and message). The chosen plan is pre-selected, and on submit the data is formatted into a message and opened in WhatsApp through a `wa.me` link. No backend or database is needed.
- **Sticky navbar** — Turns into a blurred, solid bar once the hero scrolls out of view (`IntersectionObserver`).
- **Mobile menu** — Hamburger button with proper `aria-expanded` / `aria-label` states; closes on link click or scroll.
- **Animated counters** — Stats count up with an ease-out curve the first time they enter the screen.
- **Scroll reveal** — Elements marked with `data-aos` fade in as you scroll, using a lightweight custom observer (no external library).
- **Touch-friendly carousel** — Native scroll-snap track that can be swiped on mobile or moved with previous/next buttons on desktop.
- **Responsive, mobile-first layout** — Breakpoints at 640, 720, 768, 900 and 1024 px.
- **Accessibility details** — Semantic sections, labeled controls, `alt` text on images and full support for `prefers-reduced-motion`.
- **Dark visual identity** — Near-black palette with an orange accent (`#FF4D1C`), Anton display type and Inter body text, all defined as CSS custom properties.

## Tech stack

| Layer | Tools |
| --- | --- |
| Markup | Semantic HTML5 |
| Styles | CSS3 — custom properties, Flexbox, Grid, scroll-snap, `backdrop-filter` |
| Logic | Vanilla JavaScript (ES6+), `IntersectionObserver`, `requestAnimationFrame` |
| Fonts & icons | Google Fonts (Anton, Inter) and Material Symbols |
| Local server | Node.js + Express 5 |
| Hosting | Vercel (static) |

## Project structure

```
gym-web/
├── index.html        # The whole page: sections, modal and footer
├── css/
│   └── styles.css    # Design tokens, layout, components and breakpoints
├── js/
│   └── main.js       # Navbar, menu, counters, reveal, carousel and WhatsApp form
├── public/
│   └── favicon.ico
├── server.js         # Express server for local development
├── vercel.json       # Favicon rewrite for Vercel
└── package.json
```

## Run it locally

Requirements: [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/jp-software-dev/gym-web.git
cd gym-web
npm install
npm start
```

Then open <http://localhost:3000>. You can change the port with the `PORT` environment variable.

Because the site is static, you can also just open `index.html` in a browser or serve the folder with any static server.

## Customization

- **WhatsApp number:** change `targetPhone` in `js/main.js` and the WhatsApp link in the footer of `index.html`.
- **Colors and fonts:** edit the variables in the `:root` block at the top of `css/styles.css`.
- **Plans, trainers and facilities:** edit their cards directly in `index.html`. If you rename a plan or trainer, update the matching `<option>` in the modal form too.
- **Map:** replace the `src` of the Google Maps `<iframe>` in the *Ubicación* section.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Default branch and production. |
| `development` | Day-to-day work; merge into `main` to publish. |

## Deployment

The project deploys to Vercel with no configuration besides `vercel.json`. `.vercelignore` keeps `server.js` and the Node files out of the deployment, so Vercel serves the site as plain static files.
