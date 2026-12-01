# War of Nova Command Wiki

Official responsive web wiki and Air Raid Field Manual for **War of Nova** by Revolving Games.

## Deploy to GitHub Pages (3 Steps)

1. **Create a GitHub repository** (for example `war-of-nova-wiki` under your Revolving Games GitHub org or personal account) and push this codebase to the `main` branch.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

The included workflow (`.github/workflows/deploy-pages.yml`) will automatically build and publish your site every time you push or edit a file on `main`.

> **Optional Custom Domain:** In **Settings → Pages → Custom domain**, enter a subdomain such as `wiki.warofnova.com` and point a `CNAME` record from your DNS provider to `<your-org>.github.io`.

## Updating Wiki Content

All wiki copy, ships, factions, highway mechanics, 4X systems, and FAQ entries live in two structured files:

- `src/data/wikiData.ts` (Home, Factions, Air Raid, Ships Roster, FAQ)
- `src/data/warOfNovaSystems.ts` (Base Infrastructure, Resources, Tiles, Tech Tree, 4X Combat, Strike Craft, Officers, Seasons)

You can edit descriptions, add new ships, fill in upcoming Missions & Rewards details, or update FAQ #10 directly inside GitHub's web editor — committing to `main` automatically rebuilds and updates the live wiki within ~60 seconds.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
