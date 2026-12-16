# Spec — portfolio-site

Living spec (PRD+SRS in one): the source of truth agents and humans
build against. Update it in the same change as any behaviour change.

## Vision
A public one-page showcase of a multi-site homelab: what runs, how it's deployed (Komodo/Renovate/Caddy/Cloudflare Tunnel), and the proof (screenshots).

## Users & success
Visitors arriving from LinkedIn/GitHub who want evidence of hands-on infrastructure skill. Success = they can grasp the architecture in one screen and follow the GitHub links.

## Capabilities
- Hero + proof stats (4 nodes, 15+ stacks, 7/7 services, nightly verified backups)
- Lab cards: fleet/deployment, observability, backup verification, data protection, smart home, edge access
- Screenshots: Komodo servers, Uptime Kuma, Grafana UPS cost dashboard
- Builds: Palworld ARM64 server, BabyScout Pico W, this site itself
- Sanitized stack inventory; GitHub/LinkedIn/email contact links

## Stack
Astro 5 (static), Caddy 2.11 (digest-pinned) behind Cloudflare Tunnel, Komodo-deployed on a VPS. No runtime JavaScript payloads beyond none; no analytics.

## Constraints & boundaries
- Homelab-only: no employment/résumé content, no real hostnames/IPs/credentials (node/server names pseudonymized)
- Static only: no backend, forms, or tracking; CSP stays strict (hash-pin the JSON-LD)
- First name only in the header/hero/title; no phone numbers anywhere

## Success criteria
- `npm run build` clean; Gitea CI sanity greps pass
- Live headers include CSP/HSTS/frame protections; images and security.txt serve 200
- OG image renders (1200×630) with readable wordmark
