# Client Workflow Test

This project verifies a professional static website workflow on Windows PowerShell:

- Local development with Vite
- Browser testing with Playwright
- Git/GitHub project storage
- Vercel deployment configuration
- Netlify deployment configuration
- SEO and handoff basics

## Requirements

- Node.js LTS
- npm and npx
- Git
- GitHub CLI or GitHub web access
- Vercel CLI
- Netlify CLI

## Local Development

```powershell
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://127.0.0.1:5173/`.

## Build

```powershell
npm run build
```

The production output is generated in `dist/`.

## Browser Tests

```powershell
npm run test
```

The Playwright config builds the site, starts a local preview server, and checks desktop and mobile flows.

To test a live deployment:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://your-live-url.example"
npm run test
Remove-Item Env:\PLAYWRIGHT_BASE_URL
```

## GitHub

```powershell
git init
git add .
git commit -m "Initial professional workflow test"
git branch -M main
```

Create a repository named `client-workflow-test`, then push this project.

## Vercel Deployment

```powershell
vercel login
vercel --prod
```

Use these settings if asked:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Netlify Deployment

```powershell
netlify login
netlify deploy --build --prod
```

The Netlify build settings are stored in `netlify.toml`.

## Client Handoff Notes

Before handing a website to a client, verify:

- Live URL loads over HTTPS
- Desktop and mobile layouts work
- Contact links/forms work
- SEO metadata is client-specific
- Sitemap and robots files use the real domain
- Repository is backed up on GitHub
- Deployment account ownership is agreed with the client

## Verified Test Deployments

- Vercel: `https://act-as-a-senior-full-stack.vercel.app`
- Netlify: `https://client-workflow-test.netlify.app`

Replace sitemap and robots URLs with the client's final custom domain before launch.
