# Forma Site Builder

A lightweight, static site builder. Vercel serves the builder at `/` and rewrites one-segment paths such as `/nigar-mammadova` to the same app. The published URL carries the site data in its URL fragment, so visitors can open the generated page without a per-user Vercel deployment or a database.

## Deploy to Vercel

Import this GitHub repository in Vercel and deploy it as a static site. No build command or output directory is needed. The included `vercel.json` provides the `/slug` rewrites.

## Publishing a site

After the builder is live, a user enters their content, selects a design and presses **Publish**. The app creates a link like `https://your-domain.com/user-name#site=...`. The page at `/user-name` loads the same app, which reads the design data from the fragment and renders the user site.

The current MVP is stateless: it does not create a separate Vercel deployment for every user and does not need a database. Site data is included in the share URL, so uploaded images are compressed first. This means links can become long, and a user cannot edit a previously published site from another device. A database and account system are the next step for persistent edits, short links, and site management.
