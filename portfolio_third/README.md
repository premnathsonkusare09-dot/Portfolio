# Premnath M. Sonkusre — Portfolio

A responsive personal portfolio built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Three Fiber**.

## Features

- Responsive portfolio sections for introduction, about, skills, experience, projects, education, and contact
- Interactive 3D hero experience with a fallback for devices that cannot run WebGL
- Light/dark theme support
- Resume download and profile image
- GitHub Actions workflow for automatic GitHub Pages deployment

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Install and start

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Useful commands

```bash
npm run typecheck  # TypeScript checks
npm run lint       # ESLint
npm test           # Run tests
npm run build      # Create production build in dist/
npm run preview    # Preview the production build locally
```

## Update portfolio content

- Profile and contact details: `src/data/profile.ts`
- Skills: `src/data/skills.ts`
- Projects: `src/data/projects.ts`
- Experience: `src/data/experience.ts`
- Education and certifications: their corresponding files in `src/data/`
- Profile photo: `public/images/profile.jpg`
- Resume PDF: `public/files/Premnath_M_Sonkusre_Resume.pdf`

Check that all public contact details, project descriptions, links, profile images, and the resume are correct before publishing.

## Deploy to GitHub Pages

The included workflow at `.github/workflows/deploy.yml` builds and deploys the site whenever you push to `main`.

**Important:** The current Vite configuration uses `base: '/'`, which is intended for a user-site repository named `PMSonkusre.github.io` (the published address will be `https://pmsonkusre.github.io/`). If you use a normal project repository such as `My-Portfolio-PMS`, update the Vite `base` setting and public asset paths for that repository's subdirectory before deploying.

1. Create the GitHub repository. For the current configuration, name it `PMSonkusre.github.io`.
2. Push this project to the repository's `main` branch.
3. Open **Settings → Pages** in GitHub.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for the deployment workflow to finish.

## Notes

- `node_modules/` and `dist/` are intentionally excluded from Git. GitHub Actions installs dependencies and creates the production build.
- Do not commit `.env` files, API keys, passwords, or access tokens.
- The contact form currently opens a prefilled email in the visitor's email application; it does not send data to a backend server.
