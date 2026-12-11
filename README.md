# Ismail Khan · Portfolio

A 3DS-style handheld console portfolio. Open the lid, pick an app.

## Run
```
npm install
npm run dev        # local preview
npm run build      # output in dist/
```

## Edit your content
Everything lives in `src/content.js`: bio, skills, projects, links.
- Add a headshot: put `me.jpg` in `public/` and set `photo: '/me.jpg'`.
- Add an email: set `contact.email` and an Email card appears.
- Add a project: copy one block in `projects`. It becomes an app on the console.

## Deploy
Push to GitHub, then import the repo on Vercel or Netlify (build: `npm run build`, output: `dist`).

## Live Demo

https://ismail-portfolio-rust.vercel.app
