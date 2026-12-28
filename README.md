# Forma Site Builder

A static site builder with three distinct templates (vehicle, home, personal profile) and editable section headings, three card titles/descriptions, colors, links, and cover image.

## Deploy to Vercel

Import this GitHub repository in Vercel as a static site. No build command or output directory is required. `vercel.json` routes site URLs and `/api/sites` to the static UI and Vercel Function.

For short, clean published links with persistent site data, create and connect a Vercel Blob store with read/write access to this project. The Function uses `@vercel/blob` and returns links such as `https://your-domain.com/nord-auto`; site JSON and compressed cover images are stored in Blob. Hobby has a free monthly Blob allowance and stops Blob access if its limits are exceeded, so watch usage before opening the service to broad traffic.

## User publishing flow

Users choose a template, edit the fields and publish. The app saves the site record in Blob and visitors opening `/slug` load that record through the Function. The chosen slug is checked for existing published sites. Every user edit is kept in their local browser draft; publishing an existing slug is currently blocked to avoid unauthorized overwrites. Authentication and an owner dashboard are needed for secure remote edits.

If Blob storage is not connected, the deploy still builds, but publishing and loading saved sites return a clear storage-not-configured message.
