# Roshan Singh Baghel — Developer Portfolio

A modern, responsive personal portfolio built with **React + Vite + Tailwind CSS**, with smooth **Framer Motion** animations and a working **EmailJS** contact form.

## Features

- Animated hero with typewriter role text and a code-editor mockup
- Scroll-reveal animations, scroll-progress bar, and back-to-top button
- Sections: Hero, About (+ education), Skills (animated bars), Experience, Projects, Services, Contact
- Working contact form (EmailJS) with sending / success / error states and a mailto fallback
- Fully responsive with a mobile nav menu
- Downloadable resume and social links

## Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (animations)
- React Icons
- @emailjs/browser (contact form)

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Contact form (EmailJS)

The contact form sends real emails via [EmailJS](https://www.emailjs.com/).

1. Create a free EmailJS account.
2. Add an **Email Service** (e.g. Gmail) → copy the **Service ID**.
3. Create an **Email Template** using the variables `{{from_name}}`, `{{email}}`, `{{message}}`, `{{to_name}}` → copy the **Template ID**.
4. Copy your **Public Key** from Account → General.
5. Copy `.env.example` to `.env` and fill in:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these values are not set, the form gracefully falls back to opening the visitor's email client (mailto).

## Editing your content

All personal content lives in [`src/data.js`](src/data.js) — update the
`profile`, `highlights`, `skills`, `experience`, `projects`, `services`,
`education`, and `achievements` objects to change what appears on the site.

Your resume PDF lives in [`public/Roshan_Singh_Baghel.pdf`](public/) and is
linked from the "Resume" button.

## Deploy

The site is a static build. After `npm run build`, deploy the `/dist` folder to
GitHub Pages, Netlify, or Vercel. Remember to set the `VITE_EMAILJS_*` environment
variables in your hosting provider so the contact form works in production.
