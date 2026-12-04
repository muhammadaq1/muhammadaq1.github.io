# muhammadaq.com

Personal site of Muhammad Abdul Qayyum: private AI server setup, Proxmox infrastructure and AI integration.

Plain static HTML and CSS served by GitHub Pages. There is no build step.

## Structure

- `index.html` home
- `services/private-ai/`, `services/proxmox-infrastructure/`, `services/ai-integration/`
- `work/proxmox-ceph-ha/` case study
- `about/`, `contact/`, `404.html`
- `assets/site.css`, `assets/site.js`, self-hosted fonts in `assets/fonts/`, Open Graph images in `assets/og/`
- `robots.txt`, `sitemap.xml`, `llms.txt` (plain-text site summary for AI assistants), Update them when pages change.
- **Held pages:** the four `/guides/` articles and `/services/vmware-to-proxmox-migration/` are drafts and are deliberately **not in this repository**. They need the owner's real, tested material first. When he approves them, set `PUBLISH_GUIDES` / `PUBLISH_MIGRATION` to `True` in the generator, rebuild and open a new PR.

## Switches waiting on the owner (TODO)

- **Analytics:** off. Set `CF_BEACON_TOKEN` (Cloudflare Web Analytics, recommended, no cookies) or `GA4_ID` at the top of `assets/site.js`. Only loads on `muhammadaq.com`.
- **Search Console / Bing:** verify by DNS TXT (preferred), or add the verification meta tag where the `TODO(Maq) SEARCH CONSOLE` comment is in `index.html`.
- **Contact email / booking link:** placeholders are HTML comments in `contact/index.html`. No address is published until one exists.
- **Review quotes:** only the Fiverr rating summary is shown. Word-for-word quotes go live only with the owner's OK.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
