# Keval Takodara — Developer Portfolio

A responsive dark-theme personal portfolio built with React + Vite. The content is based on the supplied resume. The resume PDF is included at `public/public-resume.pdf` and linked from the hero section.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Publish free with Cloudflare Pages

1. Create a GitHub account if you don't already have one.
2. Create a public repository named `keval-takodara-portfolio`.
3. Upload the contents of this project folder to the repository (not the enclosing folder).
4. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
5. Set build command to `npm run build` and build output directory to `dist`.
6. Deploy. Cloudflare will provide a `*.pages.dev` URL.

You can also deploy on Vercel by importing the GitHub repository; Vercel detects Vite automatically.

## Before publishing

- Confirm that the project descriptions are safe to share publicly and comply with employer/client confidentiality.
- Add your GitHub profile URL once the account is ready. The current page deliberately says it is coming soon.
- The 30% performance improvement is described as reported in the resume; retain it only if you can confidently explain the measurement in an interview.
- Confirm the resume PDF is the exact version you want recruiters to download.
