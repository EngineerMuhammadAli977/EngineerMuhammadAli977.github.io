# Muhammad Ali | DevOps Engineer Portfolio

A responsive personal portfolio built with React, Vite, GSAP ScrollTrigger, and Lenis. Content is based on the supplied CV.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

## Build locally

```bash
npm run build
npm run preview
```

## Publish to your existing GitHub Pages site

1. Download and extract this project.
2. Open your repository: `https://github.com/EngineerMuhammadAli977/EngineerMuhammadAli977.github.io`
3. Back up the current repository contents first.
4. Upload the **contents inside** the `muhammad-ali-portfolio` folder to the repository root. Do not upload the outer folder itself, and do not upload only the ZIP file.
5. Commit the files to the `main` branch.
6. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
7. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to complete.
8. Visit `https://engineermuhammadali977.github.io/`.

The included workflow builds the Vite app and deploys the `dist` folder automatically whenever you push to `main`.

## Personal details to review

- Profile photo: `public/images/muhammad-ali.webp`
- Portfolio content and links: `src/main.jsx`
- Design and responsive styling: `src/style.css`
- Page title and SEO description: `index.html`

No environment variables are required.
