# busanzstudio

Personal portfolio website of **Buddhi Sandaruwan**, a web developer with an HCI background. It presents my featured projects, background, resume, and a contact form, and is built to be fast, responsive, and accessible.

**Live site:** [https://busanzstudio-com.vercel.app/](https://busanzstudio-com.vercel.app/)

![Portfolio preview](./public/preview.png)

## Features

- **Hero section** with an introduction and a shortcut to featured projects
- **Featured projects** with live demo and source code links for each project
- **About me** with a short summary and GitHub and LinkedIn links
- **Resume** covering education, experience, research and projects, and tech skills with brand icons
- **Contact form** validated with Zod on both client and server, delivered by email through Resend
- **Responsive navigation** with a full-screen mobile menu, scroll lock, and keyboard support (Escape to close)
- **Smart navbar** that hides while scrolling down and returns when scrolling up
- **Smooth scrolling** between sections and scroll-triggered animations with Framer Motion
- **Footer** with section links, social links, and a copyright year that updates itself
- **Accessibility** focused: semantic HTML, labelled form fields, visible focus styles, and screen reader text for links that open in a new tab

## Tech stack

| Area       | Tools                                                      |
| ---------- | ---------------------------------------------------------- |
| Framework  | Next.js (App Router), React, TypeScript                    |
| Styling    | Tailwind CSS                                               |
| Animation  | Framer Motion                                              |
| Validation | Zod                                                        |
| Email      | Resend                                                     |
| Icons      | `@icons-pack/react-simple-icons` and custom SVG components |
| Linting    | ESLint with typescript-eslint                              |

## Getting started

### Prerequisites

- Node.js 20.9 or later
- npm
- A [Resend](https://resend.com) account and API key (only needed to test the contact form)

### Installation

```bash
git clone https://github.com/Busanz/busanzstudio.git
cd busanzstudio
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

| Variable             | Description                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `RESEND_API_KEY`     | Your Resend API key. Keep it server-side and never prefix it with `NEXT_PUBLIC_`.                                              |
| `CONTACT_TO_EMAIL`   | The inbox that receives messages from the contact form.                                                                        |
| `CONTACT_FROM_EMAIL` | The sender address. `onboarding@resend.dev` is for testing only. Use an address on a domain verified in Resend for production. |

Restart the dev server after changing environment variables.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the development server                 |
| `npm run build` | Create a production build                    |
| `npm run start` | Run the production build                     |
| `npm run lint`  | Run ESLint                                   |
| `npm audit`     | Check dependencies for known vulnerabilities |

## Project structure

```
src/
  app/
    api/contact/route.ts   Contact form endpoint (Zod validation + Resend)
    layout.tsx
    page.tsx
  assets/                  Images imported in components
  components/              Reusable UI (Navbar, MobileNav, ProjectCard, SectionHeader, Icons, ...)
  data/                    Content as data (projects, resume, nav links, social links)
  hooks/                   Custom hooks (useHideOnScroll)
  sections/                Page sections (Hero, FeaturedProjects, About, Resume, Contact, Footer)
  utils/                   Helpers, types, animations, and the shared contact schema
public/                    Static files served from the site root
```

## Editing the content

Most content lives in the `src/data` folder, so you can update the site without touching components:

- **Projects:** edit the `featuredProjects` array. Each project takes a title, role, description, image, tags, `liveUrl`, and an optional `repoUrl`.
- **Resume:** edit the education, experience, research and projects, and `techSkills` arrays. Skill logos come from `@icons-pack/react-simple-icons`, and you can browse icon names at [simpleicons.org](https://simpleicons.org).
- **Navigation and social links:** edit the nav link and social link data files. Each nav `section` value must match the `data-section` attribute on its section.

## Contact form

The form posts to `/api/contact`:

1. The browser validates the input with the shared Zod schema in `src/utils/contactSchema.ts`.
2. The route handler validates it again on the server, so the rules cannot be bypassed.
3. A hidden honeypot field silently drops most simple bot submissions.
4. The message is sent through Resend, with the visitor's address set as the reply-to so I can answer directly.

## Deployment

The site can be deployed to any host that supports Next.js, such as [Vercel](https://vercel.com).

1. Push the repository to GitHub and import it into your host.
2. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as environment variables.
3. Verify your sending domain in Resend and update `CONTACT_FROM_EMAIL`.
4. Redeploy. Dependency updates and security patches only take effect once a new build is live.

## Security

- The API key is only read on the server and never exposed to the browser.
- Messages are sent as plain text, so visitor input is never rendered as HTML.
- Run `npm audit` regularly and keep Next.js on the latest patched version.

## Author

**Buddhi Sandaruwan**

- GitHub: [github.com/Busanz](https://github.com/Busanz)
- LinkedIn: [linkedin.com/in/buddhi-sandaruwan](https://www.linkedin.com/in/buddhi-sandaruwan/)

## License

Copyright (c) [2026] Buddhi Sandaruwan. All rights reserved.
