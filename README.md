# Iron Forge — Gym Landing Page

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Live demo:** <https://gym-web-iron-forge.vercel.app>

Single-page website for **Iron Forge**, a fitness center. It presents the facilities, trainers, membership plans and location, and turns visitors into leads by sending their sign-up request straight to the gym's WhatsApp.

The site is written in plain HTML, CSS and JavaScript, with no framework and no build step. It includes a small Express server to run it locally and is deployed on Vercel as a static site.

## Sections

| Section | What it shows |
| --- | --- |
| **Home** | Looping background video, headline, call-to-action buttons and four animated stats (members, trainers, years, hours). |
| **Facilities** | Horizontal carousel of 7 areas: weights, cardio, group classes, functional zone, pool, food area and locker rooms. |
| **Trainers** | Cards for 4 certified trainers with their specialty and bio. |
| **Plans** | 3 memberships: monthly ($549/month), semiannual ($449/month, highlighted) and annual ($379/month), with what each one includes. |
| **Location** | Embedded Google map, address, opening hours and contact details. |
| **Contact** (footer) | Brand information, social networks, quick navigation and contact details. |

## Features

- **WhatsApp lead form:** every "Join now" or "Choose plan" button opens a modal form (name, phone, email, plan, preferred trainer and message). The chosen plan comes preselected, and on submit a message is built and opened in WhatsApp through a `wa.me` link. No backend or database required.
- **Fixed navigation bar:** it turns solid with a blur once the hero leaves the viewport (`IntersectionObserver`).
- **Mobile menu:** hamburger button with correct `aria-expanded` / `aria-label` states; it closes when a link is chosen or the page is scrolled.
- **Animated counters:** the numbers count up with a smooth ease-out the first time they enter the viewport.
- **Reveal on scroll:** elements with `data-aos` fade in through a lightweight in-house observer, with no external libraries.
- **Touch carousel:** native *scroll-snap* track that swipes on mobile and moves with buttons on desktop.
- **Mobile-first responsive design:** breakpoints at 640, 720, 768, 900 and 1024 px.
- **Accessibility details:** semantic sections, labeled controls, `alt` text on images and full `prefers-reduced-motion` support.
- **Dark visual identity:** near-black palette with an orange accent (`#FF4D1C`), Anton for headings and Inter for body text, all defined as CSS custom properties.

## Tech stack

| Layer | Tools |
| --- | --- |
| Markup | Semantic HTML5 |
| Styles | CSS3: custom properties, Flexbox, Grid, scroll-snap, `backdrop-filter` |
| Logic | Vanilla JavaScript (ES6+), `IntersectionObserver`, `requestAnimationFrame` |
| Fonts and icons | Google Fonts (Anton, Inter) and Material Symbols |
| Local server | Node.js + Express 5 |
| Hosting | Vercel (static) |

## Project structure

```
gym-web/
├── index.html        # The whole page: sections, modal and footer
├── css/
│   └── styles.css    # Design tokens, layout, components and breakpoints
├── js/
│   └── main.js       # Navigation, menu, counters, reveals, carousel and form
├── public/
│   └── favicon.ico
├── server.js         # Express server for local development
├── vercel.json       # Favicon rewrite on Vercel
└── package.json
```

## Run it locally

Requirements: [Node.js](https://nodejs.org/) 18 or later.

```bash
git clone https://github.com/jp-software-dev/gym-web.git
cd gym-web
npm install
npm start
```

Then open <http://localhost:3000>. You can change the port with the `PORT` environment variable.

Since the site is static, you can also open `index.html` in the browser or serve the folder with any static server.

## Customization

- **WhatsApp number:** change `targetPhone` in `js/main.js` and the WhatsApp link in the footer of `index.html`.
- **Colors and fonts:** edit the variables in the `:root` block at the top of `css/styles.css`.
- **Plans, trainers and facilities:** edit their cards directly in `index.html`. If you rename a plan or a trainer, update its `<option>` in the form as well.
- **Map:** replace the `src` of the Google Maps `<iframe>` in the *Location* section.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Main branch and production. |
| `development` | Day-to-day work; merged into `main` to publish. |

## Deployment

The project is deployed on Vercel with no configuration beyond `vercel.json`. `.vercelignore` leaves out `server.js` and the Node files, so Vercel serves the site as static files.
