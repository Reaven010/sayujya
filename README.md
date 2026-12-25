# Sayujya Tiwari — Portfolio

A responsive React + Vite portfolio prepared as a standalone, GitHub-ready codebase.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Before publishing
1. Open `src/main.jsx` and replace the placeholder email, GitHub URL, and LinkedIn URL in the `PROFILE` object.
2. Add your resume PDF as `public/resume.pdf` (create the `public` folder if needed).
3. Replace `href: '#'` on project cards with the actual repository or live-demo URLs.
4. Review all project descriptions, dates, metrics, and certification URLs for accuracy.

## Push to GitHub
Create an empty repository on GitHub, then run:
```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Deploy
Import the GitHub repository into Vercel. Vercel detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory.

## Routes
- `/` — Home
- `/projects` — Projects
- `/experience` — Experience, education, certifications
- `/tools` — Skills and tools
- `/blog` — Blog landing page
- Any unknown route — 404

## Notes
This is a standalone React recreation, not a native Framer source export. The design and content are editable in the source files. The original Framer project remains separate.
