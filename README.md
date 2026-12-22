# Data Analyst Portfolio

This portfolio is designed as a static website for a data professional. It is built to be fast, mobile-friendly, and easy to deploy to GitHub Pages, Netlify, or Vercel without any server setup.

## Run locally

You need Node.js 18 or newer. No dependencies need to be installed.

```bash
npm run dev
```

Then open <http://localhost:8080> in your browser. Press `Ctrl+C` in the terminal to stop the server.

If port 8080 is already in use, choose another port. On macOS/Linux:

```bash
PORT=3000 npm run dev
```

On Windows PowerShell:

```powershell
$env:PORT=3000; npm run dev
```

## Folder structure

- `index.html` – landing page with hero, about, skills, portfolio preview, demo section, blog preview, and contact form
- `projects.html` – full project portfolio page
- `blog.html` – research and writing archive page
- `css/styles.css` – main site styling and responsive layout
- `js/site.js` – project/blog rendering, contact form handling, and simple interactivity
- `data/site-content.json` – the main content file used by the site (profile, projects, blog)
- `data/projects.json` – fallback project metadata
- `data/blog-posts.json` – fallback blog metadata
- `images/` – images and branding assets
- `assets/resume/` – downloadable resume PDF
- `favicon.svg` – favicon for branding and browser tabs
- `package.json` – `npm run dev` / `npm start` scripts
- `scripts/dev-server.js` – dependency-free local development server

## Editing content

Site content lives in `data/site-content.json` (profile, projects, blog entries). Edit that file directly, then verify locally with `npm run dev` before merging changes to `main` through a pull request. There is deliberately no public admin page: a browser-only login is not real security.

## How to add a new project

Add an entry to the `projects` list in `data/site-content.json`:

```json
{
  "name": "Project Name",
  "summary": "Short summary of the analysis or dashboard.",
  "initials": "PN",
  "tags": "Power BI, SQL, DAX",
  "liveDemo": "https://your-demo-link.com",
  "github": "https://github.com/Gynx-c/project"
}
```

## How to add a blog/article entry

Add an entry to the `blog` list in `data/site-content.json` with title, category, excerpt, and link.

## Deployment

Because this site is static, it can be deployed on any static host:

- GitHub Pages
- Netlify
- Vercel

No backend is required unless you want to connect the contact form to a provider such as FormSubmit, Formspree, or your own email API.

## Resume

Use the resume PDF at `assets/resume/Olojo Eyitayomi Resume.pdf`.

## Notes

- The featured section showcases DataDojo. Dashboard screenshots/PDF demos can be added later; do not embed confidential employer or client dashboards.
- The contact form posts through FormSubmit to the email address shown on the site; confirm that address before deployment.
- `main` is protected: changes land through a test branch and pull request after local verification.
