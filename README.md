# Mohamed Tarek Farag — Personal Portfolio

A five-page bilingual personal portfolio built with plain HTML, CSS and JavaScript. It uses no framework, remote font, paid service, or third-party JavaScript dependency.

## Pages

- `index.html` — Home
- `about.html` — About Me
- `education.html` — Education
- `skills.html` — Skills and learning areas
- `projects.html` — Projects and academic work

## Run locally

The site is static and can be opened directly by double-clicking `index.html`. For a local web-server preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Edit the content

1. Open the relevant HTML page to edit layout, links, or page-specific sections.
2. Edit `assets/site.js` to change English and Arabic copy. The translation dictionary is at the top of the file.
3. Edit `assets/styles.css` to change colours, spacing, typography, responsive layouts, or animation timing. The main palette is defined in `:root` at the top.
4. Replace the initials mark or favicon by editing `assets/favicon.svg` and the shared brand markup in the HTML files.
5. Add public contact details only after deciding which email address and profiles should appear publicly. There are intentionally no invented contact links in this version.

## Interaction and accessibility

- Five independent HTML pages with a shared navigation system and active-page state.
- English/Arabic language toggle. The chosen language is remembered in browser local storage; Arabic switches the page direction to RTL.
- Mobile navigation menu with keyboard Escape support.
- Home-page radar sweep animation with a pause/play control. It is decorative only and does not represent real sensor data.
- Project and skill category filters.
- Expandable project detail panels.
- Scroll progress indicator and reduced-motion support.
- Semantic headings, keyboard-friendly links and buttons, visible focus handling via browser defaults, and a skip link.

## Content accuracy notes

- The academic files identify Innovation University and the Faculty of Computers and Information Technology; the exact formal programme/degree title and current year should be confirmed before public publication.
- C++ is labelled as introductory coursework practice based on submitted exercise sheets.
- The Arduino Uno radar entry is labelled as documented design; a completed physical build, code repository and test results are not yet verified.
- The AI smart-room radar is shown as concept artwork, not an implemented product.
- Machine Learning, NLP and UX/UI appear as learning interests / an explored proposal, not proven implementation skills.
- Student ID is intentionally omitted from the public site.

## Publishing

### GitHub Pages

This repository includes `.github/workflows/deploy.yml` for automatic deployment. No build command or framework is required.

1. Create a **public** repository named `mohamed-tarek-portfolio` under the GitHub account that will own the site. Leave it empty (do not initialize it with a README, license, or `.gitignore`) so the first site commit can be uploaded cleanly.
2. Upload the complete contents of this folder to the repository's `main` branch.
3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions** and confirm that **Deploy portfolio to GitHub Pages** completes successfully. The published address should be `https://<username>.github.io/mohamed-tarek-portfolio/`.

Every subsequent push to `main` triggers a new deployment. GitHub Pages is publicly accessible; review all content before publishing. No build command is required.

Before publishing, update the academic details, project status, and public contact links after reviewing the content notes.
