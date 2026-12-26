# Mingqing portfolio

The homepage contains the name, introduction, and selected projects. The navigation links to `/work/` for the full, filterable collection. Project details, Lab, and Info each have their own URL.

## Run locally

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Update the portfolio

| Edit | Location |
| --- | --- |
| Bio, education, email, social accounts, and résumé | `content/profile.js` |
| Work categories and labels | `content/categories.js` |
| Project order, category membership, media, detail sections, and live links | `content/projects.js` |
| Lab experiments | `content/lab.js` |
| Name artwork and available variants | `content/home.js` |
| Homepage featured projects and their order | `content/home.js` |
| Colors, typography, and shared spacing | `src/styles/theme.css` |
| Home layout, work grid, and motion | `src/styles/site.css` |
| Reusable markup | `src/templates/` |

Projects appear in array order. Use category IDs in `categories` to include a project in multiple filters. Set `status: 'placeholder'` for a slot awaiting material. A placeholder has no detail link. Remove it when a confirmed project takes its place.

List published project slugs in `home.featuredProjectSlugs` in the order they should appear on the homepage.

A project with a `slug` gets a standalone detail page. Add background, process, design decisions, and outcomes as ordered `blocks` using `type: 'text'`, `heading`, and a `text` array. Add `image` or `video` blocks with `src`, `width`, `height`, `alt`, and an optional `caption`. Videos support `poster` and a captions track. For team projects, set `team: true` and fill `contributions` with the designer’s own role and work. Add `demo` only when an external demo is ready. Lab entries can use the same media and block fields, with a `slug` for a detail page or a `demo` for a direct link.

Keep source assets outside the site build. Export compressed previews into `public/media`, include small screens in image `srcset` when available, and provide posters and captions for videos as applicable. Store the résumé in `public` and set its site-relative path in the profile.

The zine preview and the Immersion spread are compressed versions of images from the original project. [Source project](https://github.com/kyogo-natsu/the-blue-i-cant-keep)

## Deploy on Vercel

Import this GitHub repository as a Vercel project. The checked-in `vercel.json` builds the static pages into `dist/`. There are no runtime environment variables. Vercel’s Git integration can deploy each push to the production branch once connected.
