# pythonpaul.net — Paul Nguyen's homelab

Personal website about Paul Nguyen's homelab: a multi-site self-hosted
platform (Unraid home server + three VPS nodes) running Docker Compose
stacks deployed with Komodo, monitored with Prometheus/Grafana and
Uptime Kuma, backed up nightly with dead-man's-switch verification, and
exposed via Cloudflare Tunnel — no open inbound ports.

Static Astro site, served by Caddy on a VPS behind the tunnel itself.

## Develop

```bash
npm ci
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

## Deploy

- Gitea Actions (`.gitea/workflows/build.yml`) builds the site on every
  push to `main` with Node 22, runs sanity checks (no internal
  hostnames/IPs/secrets and no work-related content in the built
  output), and uploads `dist/` as an artifact.
- Production serving is defined in the private `pnguyen/docker-compose`
  repo under `apps/portfolio-site/` (Komodo stack `portfolio-site`):
  Caddy serves the built files from a host directory on the VPS and joins
  the external `proxy-net` network used by the Cloudflare Tunnel.
- To deploy a new build: download the `portfolio-dist` artifact (or build
  locally), sync `dist/` to the host directory, and recreate the
  `portfolio-site` stack in Komodo.

## Content & privacy rules

Built output must never contain: LAN/WAN IPs, Tailscale addresses,
container IDs/MACs, healthchecks ping URLs/UUIDs, tunnel tokens, internal
hostnames, media-automation service names (referred to generically as
"media services" if mentioned at all), or employment/résumé content —
this site is about the homelab only. The CI sanity check enforces most
of this list; review content by hand as well.

## Pages

- `/` — one-page homelab tour: fleet & deployment, observability,
  verified backups, data protection, smart home, builds, and a
  sanitized stack inventory. Links to GitHub and LinkedIn.
