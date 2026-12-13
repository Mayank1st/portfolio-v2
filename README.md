# Mayank Kumar · Portfolio v2

Live: https://mayank1st.github.io/portfolio-v2/

A static site built with [Astro](https://astro.build). Every push to `main` builds and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321/portfolio-v2/
npm run build      # production build in dist/
npx astro check    # type and content checks
```

## Change the content

You never need to touch a component to add or remove content.

| What | Where |
|---|---|
| Name, intro, rotating phrases, stats, stack, pipeline, "Ask my agent" answers | `src/data/site.ts` |
| Projects | `src/content/projects/*.md`, one file each |
| Journey (study and work) | `src/content/journey.json` |
| Certifications | `src/content/certs.json` |
| Section order, or dropping a section | `src/pages/index.astro` |

### Add a project

Copy any file in `src/content/projects/`, rename it, and edit the fields. `order` sets its position. To hide a project without deleting it, add `draft: true`.

Screenshots and a live link are optional:

```yaml
url: https://your-live-link.com
repo: https://github.com/Mayank1st/some-repo
shots:
  - src: ../../assets/shots/remy-1.png
    alt: Remy drafting a reply in a campaign chat
  - src: ../../assets/shots/remy-2.png
    alt: Guardrail check before the reply is sent
```

Put the image files in `src/assets/shots/`. Astro resizes and compresses them at build time. The first shot becomes the card cover; with more than one, the popup shows thumbnails.

### Add a certification

Add an object to `src/content/certs.json`:

```json
{
  "id": "aws-cloud-practitioner",
  "order": 1,
  "name": "AWS Certified Cloud Practitioner",
  "issuer": "Amazon Web Services",
  "date": "Mar 2025",
  "category": "Cloud",
  "skills": ["AWS", "Cloud"],
  "url": "https://link-to-the-credential"
}
```

While the list is empty, the section shows a link to LinkedIn. Filter chips appear once there are two or more categories, and "Show all" appears after six certificates.

If a field is missing or has the wrong type, `npm run build` stops with an error that names the file and field, so a broken entry never goes live.

## Structure

```
src/
  components/      one file per section, robots in components/robots/
  content/         projects, journey, certifications
  data/site.ts     page text and the Ask my agent answers
  layouts/Base.astro   <head>, SEO and share tags
  styles/global.css    colours (Fog light, Pine dark), type, shared classes
public/            favicon, share image, robots.txt
```

## Moving to your own domain

In `astro.config.mjs`, set `site` to the domain and `base` to `'/'`, then add the domain under Settings → Pages in the repo.
