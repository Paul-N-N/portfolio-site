# Agent instructions — portfolio-site

Personal website (pythonpaul.net): a static Astro one-pager about a self-hosted homelab. No backend, no auth, no database — content and presentation only.

## Commands
- Dev: `npm run dev` (localhost:4321)
- Build: `npm ci && npm run build` → `dist/`
- Preview: `npm run preview`

## Testing
Build must pass, plus CI sanity greps (no work-related strings, no internal hostnames/IPs in `dist/`). There is no test suite; the build + `grep` gate in `.gitea/workflows/build.yml` is the harness.

## Project structure
- `src/pages/` — pages (index, 404); `src/layouts/BaseLayout.astro` — shell/meta/JSON-LD
- `src/styles/global.css` — all styling (design tokens in `:root`)
- `public/` — images, favicon set, `og.png`, `.well-known/security.txt`
- `Caddyfile` — serving config (security headers, CSP, caching), deployed to the VPS

## Code style
Astro components + single global stylesheet. No inline `style=` attributes (CSP `style-src 'self'`), no inline scripts except the hash-pinned JSON-LD in BaseLayout. If the JSON-LD changes, recompute its SHA-256 and update the CSP in `Caddyfile` in the same commit.

## Git workflow & boundaries (harness)

- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/)
  `type(scope): imperative summary` — types: `feat fix docs style refactor
  perf test build ci chore revert`. Enable the gate once per clone:
  `git config core.hooksPath .githooks`. CI (`commit-check` workflow)
  re-validates every PR/push range; merge commits are exempt.
- Direct pushes to `main` are fine for small changes; keep each commit one concern.
- **Specs before code:** behavioural changes update the spec first
  (see `SPEC.md`); implementation follows in small, reviewable commits.

### ✅ Always
- Run the repo's tests/build before declaring done; keep diffs scoped to one concern
- Update docs/spec in the same change when behaviour changes

### ⚠️ Ask first
- New dependencies, CI changes, schema or infrastructure changes, force-pushes
- Any change to `Caddyfile` security headers or the CSP hash (verify live headers after deploy)

### 🚫 Never
- Commit secrets, tokens, real `.env` values, or personal data
- Publish real hostnames, IPs, tokens, or employment/résumé content (site is homelab-only; see SPEC.md)
- Edit generated/vendor directories by hand
- Delete or skip a failing test to make CI pass
