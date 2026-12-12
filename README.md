# Kollu Swamy Prasad · Portfolio

A React + Vite portfolio with selected case studies, background and recruiter contact links. The production site is [kollu-swamy-prasad.vercel.app](https://kollu-swamy-prasad.vercel.app/).

## Run locally

```sh
npm ci
npm run lint
npm run test
npm run build
npm run dev
```

## Keep it current

- Edit `src/data/projectsData.js` to add projects and reorder featured case studies. Include a live URL only when public visitors can use it. Keep measured impact and production claims out unless you can support them.
- Edit `src/data/profile.js` for professional links, skills and certificates. The résumé button is an email request. To offer a public download, first review and approve a current PDF without private details.
- Add or remove corresponding project paths in `public/sitemap.xml`.
- Vercel uses `vercel.json` to serve bookmarked case-study routes and redirect the retired recipe URL.
- Before merging a content change, check the Vercel preview at a phone width: Work, case-study deep links, résumé and Contact. Verify public links in a signed-out browser.
