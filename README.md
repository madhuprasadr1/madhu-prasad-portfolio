# Madhu Prasad R — Portfolio Website

Personal engineering portfolio for **Madhu Prasad R** (B.E. AI & Machine Learning, BIET Davanagere), built as a zero-dependency, fast static site ready for immediate free hosting.

## Structure
- `index.html` — Responsive semantic HTML5 portfolio covering Presence, Verified Impact Benchmarks, 6 Filterable AI/ML Flagship Case Studies, Engineering Stack Matrix, IEEE Research & Hackathons, and Contact Composer.
- `styles.css` — Dark obsidian (`#070708`) and burnt-terracotta (`#E06D44`) editorial styling paired with `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- `app.js` — Interactive category filters, frosted case-study benchmark modal, halftone particle scatter canvas with `MOTION ON/OFF` toggle, IST footer clock, one-click clipboard copy, and email composer.
- `assets/` — Custom halftone portrait (`madhu-portrait.jpg`), Metro Sarathi ablation visual & architecture diagram, and monogram favicon.
- `docs/` — Bundled `Metro_Sarathi_IEEE_Paper.pdf`.

## Local Preview
Run a static server inside this folder:
```powershell
python -m http.server 8080
```
Open `http://127.0.0.1:8080/`.

## Deploy to Free Hosting
- **GitHub Pages:** Push this folder as the root of a repository (e.g., `madhuprasadr1.github.io`), keep the included `.nojekyll` file, and enable *Settings -> Pages -> Deploy from main / (root)*.
- **Vercel / Netlify / Cloudflare Pages:** Drag-and-drop this folder or connect its repository with build command empty and output directory `.`.
