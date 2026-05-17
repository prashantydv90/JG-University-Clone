# JG University Landing Page

A modern, responsive landing page for **JG University** (inspired by [jguni.in](https://jguni.in/)), built with Next.js and Tailwind CSS.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Hero section with animated gradient background
- Sticky glass-morphism navbar with mobile menu
- About, Programs, Features, Testimonials, CTA, and Footer sections
- Smooth scroll animations via Framer Motion
- Modern navy & gold university theme

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Programs.tsx
│   ├── Features.tsx
│   ├── Testimonials.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
└── lib/
    └── data.ts
```

## License

This project was created as an internship assignment. Original work.
