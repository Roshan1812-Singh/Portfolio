# Roshan Singh Baghel — Developer Portfolio

A modern, responsive personal portfolio built with **React + Vite + Tailwind CSS**.

## Features

- Dark, modern UI with animated hero, typewriter role text, and scroll-reveal sections
- Sections: Hero, About, Skills, Experience, Projects, Education, Achievements, Contact
- Fully responsive (mobile, tablet, desktop) with a mobile nav menu
- Downloadable resume and quick-contact links

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Editing your content

All personal content lives in [`src/data.js`](src/data.js) — update the
`profile`, `experience`, `skills`, `projects`, `education`, and `achievements`
objects to change what appears on the site.

Your resume PDF lives in [`public/Roshan_Singh_Baghel.pdf`](public/) and is
linked from the "Download Resume" button.

## Deploy

The site is a static build. After `npm run build`, deploy the `/dist` folder to
GitHub Pages, Netlify, or Vercel.
