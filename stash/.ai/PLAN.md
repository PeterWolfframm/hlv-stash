# Stash — Project Setup Checklist

Living checklist for configuring this Stardrive project as an English-only personal blog.

## Done

- [x] Repository mode set to `project` (`STARDRIVE_AGENT_MODE.md`)
- [x] Trim demo pages, multi-language scaffolding, unused collections
- [x] Core identity in `theme.config.ts` (English-only, promos off)
- [x] `notes` and `sources` content collections + routes
- [x] Sveltia CMS admin UI (`public/admin/`)
- [x] Blog-first navigation and homepage
- [x] `pnpm run check` passes

## Open / follow-up

- [ ] **Production URL** — replace placeholder in `theme.config.ts` when domain is known
- [ ] **Favicons** — follow [FAVICON_GUIDE.md](./FAVICON_GUIDE.md) when logo is ready
- [ ] **OG / social images** — replace `public/images/og.png`, `x.png`, `structured-preview.png`
- [ ] **Sveltia OAuth proxy** — deploy GitHub auth worker and set `backend.base_url` in `public/admin/config.yml`
- [ ] **GitHub repo** — confirm `backend.repo` in Sveltia config matches the remote
- [ ] **Cloudflare deploy** — update `wrangler.jsonc` env names, `_headers`, `_redirects`; disable Speed Brain
- [ ] **Article fallback image** — add custom `articles-fallback.jpg` if using hero images without per-post images

## Content

Blog categories: `music`, `records`, `tech`, `business`, `society`, `politics`

Collections:

| Collection | Path                       | CMS                |
| ---------- | -------------------------- | ------------------ |
| Articles   | `src/content/articles/en/` | Sveltia → Articles |
| Notes      | `src/content/notes/en/`    | Sveltia → Notes    |
| Sources    | `src/content/sources/en/`  | Sveltia → Sources  |
