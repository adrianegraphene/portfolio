# Adrian Garcia Portfolio

A Gatsby-powered personal portfolio site with a bold, content-first layout.

## Local development

```shell
npm install
npm run develop
```

The site runs at `http://localhost:8000`.

## Update content

- Edit profile data, links, and project cards in `src/data/site.js` (seeded from your resume and LinkedIn PDFs).
- Replace the PDFs in `static/docs/` with your latest resume and LinkedIn export.
- Update `siteUrl` in `gatsby-config.js` after you know your Netlify domain.

## Deploy to Netlify

This repo includes `netlify.toml`, so Netlify should detect the build settings:

- Build command: `npm run build`
- Publish directory: `public`
- Node version: `20`

Connect the repository in Netlify and trigger a deploy.
