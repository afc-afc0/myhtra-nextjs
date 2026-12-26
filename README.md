# Myhtra

Ahmet Cengiz's personal site: [myhtra.co](https://myhtra.co). Static pages built with Next.js. No server, login or database.

## Change something

- **Blog post**: add `src/content/posts/<url-name>.md`, starting with:

  ```
  ---
  title: My post
  date: 2026-12-25
  ---
  ```

  Its images go in `public/blog/`. Don't rename existing posts: the TimeFlies app links to its privacy and account pages by URL.

- **Resume, experience, projects**: `src/app/(default)/_content/profile.ts`

## Run it

```bash
corepack enable pnpm
pnpm install
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build   # writes the site to out/
```

Response headers are in `public/staticwebapp.config.json` (Azure Static Web Apps). The GitHub graph is read at build time, so it is as fresh as the last build.
