# Kavitapu Dhanush — Editorial Developer Portfolio

A warm-cream, typography-driven personal portfolio built with plain HTML, CSS, and JavaScript (no build step or external JS dependencies).

## Run Locally
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Files
- `index.html` — Semantic editorial layout covering Navigation, Hero, About, Experience, Open to Opportunities, Tech Stack, Projects, Achievements, Education, Contact, and Footer.
- `style.css` — Warm cream (`#F5F2EB`), deep ink (`#171717`), and editorial red (`#D92D25`) design system with responsive breakpoints and `prefers-reduced-motion` support.
- `script.js` — Smooth intro loader, active section tracking, IntersectionObserver reveals, field-note typewriter carousel, interactive tech-stack inspector, project case-study modal, certificate preview modal, resume notice modal, copy-email button, and validated contact form (mailto fallback).
- `images/` — Verified project preview assets.
- `robots.txt` & `sitemap.xml` — SEO crawler files for `https://dhanushportfolio-lyart.vercel.app/`.

## Adding Optional Personal Assets
To avoid fake stock images or broken links, add these real files when ready:
1. **Workspace photo:** Add `images/workspace.jpg` and update `.workspace-plate` in `index.html`.
2. **Resume PDF:** Add `resume.pdf` to the root folder and update `#resume-btn` to a download link (`<a href="resume.pdf" download>`).
