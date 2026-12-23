# PR Chapagain Labs

> A world of digital experiments. A personal archive of ideas, projects, and creative explorations.

Official website of **PR Chapagain** ([prchapagain.com.np](https://prchapagain.com.np)) — pure static HTML/CSS/JS built for fast loading on Cloudflare Pages and GitHub Pages.

## Structure

- `/` — Home (bilingual EN / नेपाली, dark & light themes)
- `/blog/` — Facebook-style feed & full essays (with `See more`, Like, Comment, Share icons)
- `/writings/` — Sahitya (original Nepali stories, poems, and muktaks)
- `/lab/` — Interactive Nepali tools (Transliteration, Quote Card PNG Studio, BS ↔ AD, Panchang)
- `/projects/` — Digital experiments & linked GitHub repositories
- `/madal/` — Virtual Madal Studio (also embedded playable inside `/blog/madalvst-by-pk/` & `/projects/madal-vst/`)
- `/admin/` — Creator Studio (new posts, live feed preview, comments moderation, analytics dashboard, GitHub publishing)
- `/about/` & `/contact/` — Author notes & direct message channels
- `/hisabkitab/` — HisabKitab privacy policy

## Rebuild

```bash
SITE_URL=https://prchapagain.com.np node scripts/build-universe.mjs
```

No Jekyll, Ruby, or bundler step required — serve the repository root directly on Cloudflare Pages or GitHub Pages.
