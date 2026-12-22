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
- `admin.html` – personal content management dashboard for adding projects, research, and profile content
- `css/styles.css` – main site styling and responsive layout
- `css/admin.css` – admin dashboard styling
- `js/site.js` – project/blog rendering, contact form handling, and simple interactivity
- `js/admin.js` – admin dashboard logic for saving, importing, and exporting content
- `data/site-content.json` – the main content file used by the site and exported from the admin panel
- `data/projects.json` – fallback project metadata
- `data/blog-posts.json` – fallback blog metadata
- `images/` – images and branding assets
- `assets/resume/` – downloadable resume PDF
- `favicon.svg` – favicon for branding and browser tabs
- `package.json` – `npm run dev` / `npm start` scripts
- `scripts/dev-server.js` – dependency-free local development server

## Self-serve content manager

Open `admin.html` in your browser to manage the content yourself without editing project files by hand.

From that page you can:

- update your profile and contact information
- add or remove projects
- add or remove research/blog items
- update the embedded dashboard URL
- export the final content as a JSON file
- import a saved JSON file later

The data is saved in your browser first, and then you can download a `site-content.json` file to keep with the site or upload it again later.

## How to add a new project

1. Open `admin.html` and add a new project card.
2. Fill in the project title, summary, tags, and links.
3. Click "Download JSON" and save the file.
4. Use that JSON as your content source for the final static site.

If you prefer to edit raw JSON directly:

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

1. Open `admin.html`.
2. Add an article card with title, category, excerpt, and link.
3. Export the JSON again when finished.

## Deployment

Because this site is static, it can be deployed on any static host:

- GitHub Pages
- Netlify
- Vercel

No backend is required unless you want to connect the contact form to a provider such as FormSubmit, Formspree, or your own email API.

## Resume

Use the resume PDF at `assets/resume/Olojo Eyitayomi Resume.pdf`.

## Notes

- The Power BI demo block still includes a placeholder embed URL. Replace it with an actual Publish to Web iframe URL, or remove the demo section until one is available.
- The contact form posts through FormSubmit to the email address shown on the site; confirm that address before deployment.
- `admin.html` is a browser-only content editor. Its login is not real security, so do not rely on it to protect anything sensitive.
