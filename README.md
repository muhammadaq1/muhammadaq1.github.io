# muhammadaq.com

Personal site of Muhammad Abdul Qayyum: private AI server setup, Proxmox infrastructure and AI integration.

Plain static HTML and CSS served by GitHub Pages. There is no build step.

## Structure

- `index.html` home
- `services/private-ai/`, `services/proxmox-infrastructure/`, `services/ai-integration/`
- `work/proxmox-ceph-ha/` case study
- `about/`, `contact/`, `404.html`
- `assets/site.css`, `assets/site.js`, self-hosted fonts in `assets/fonts/`, Open Graph images in `assets/og/`
- `robots.txt`, `sitemap.xml` (update `lastmod` and add new pages when pages change)

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
