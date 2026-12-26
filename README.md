# Safayet Hossain Nahin: Portfolio

A responsive portfolio built with **React, Vite, Tailwind CSS and DaisyUI**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel choose **Add New → Project**, import the repo and keep the defaults (Framework: Vite).
3. `vercel.json` already makes project and blog URLs (for example `/projects/biker-zone`) work after a refresh.

## Edit your content

Everything lives in **`src/data.js`**. Search for `EDIT` to find what still needs your details:

- Live and GitHub links for each project
- Video resume link (YouTube or Google Drive share link)
- Hobbies, personality text and the three blog stories (drafts)
- Skill percentages
- Facebook / X links (leave empty to hide the buttons)

Other files you may replace:

| File | What it is |
|---|---|
| `public/photo.jpg` | Hero photo |
| `public/SAFAYET_HOSSAIN_NAHIN.pdf` | Resume used by every Download button |
| `public/projects/*.svg` | Placeholder project covers. Replace with real screenshots (PNG or JPG) and update `image` in `src/data.js` |
| `public/blog/*.svg` | Blog cover art |

## Contact form

Messages are sent with [FormSubmit](https://formsubmit.co) to the email in `src/data.js`, so no backend is needed. **The first time you receive a message, FormSubmit emails you an activation link. Click it once** and later messages arrive normally.

## Design

Dark, glassy "midnight" look with violet and cyan glow, mixing ideas from two reference portfolios: a floating glass navbar with a Let's connect button, `// 01. About` style section labels, a featured project with filter tabs, skill category tabs with percentages, numbered experience cards, stat tiles, a pointer spotlight on cards and a big "Thanks for visiting" footer. A light theme is available from the toggle in the navbar.

## Sections

Floating glass navbar, hero with particle background, typed designation, resume button and social links, About, Skills (animated bars, grouped), Education, Experience, Projects (cards plus detail pages), Research and publications (the unique section), Blog (3 stories), Video resume, Contact form, Footer. Light and dark themes.
