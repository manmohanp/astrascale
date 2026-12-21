# AstraScale AI website

A static website: plain HTML, no build step. Fonts load from Google Fonts.

## Pages

| File | URL |
| --- | --- |
| `index.html` | `/` |
| `about.html` | `/about` |
| `privacy.html` | `/privacy` |
| `terms.html` | `/terms` |
| `services.html` | `/services` |
| `platform.html` | `/platform` |
| `industries.html` | `/industries` |
| `404.html` | shown for any unknown URL |

`vercel.json` turns on clean URLs (no `.html`) and adds basic security headers.

## Sharing previews (WhatsApp, LinkedIn, Slack, X)

Every page has Open Graph and Twitter card tags, with a 1200×630 share image in `og/` (home, services, platform, industries, about; privacy and terms use the home image).

The tags use absolute links to `https://astrascale.vercel.app`. When the custom domain goes live, replace that address in every `.html` file so previews point at the new domain.

WhatsApp and LinkedIn cache previews. After changing an image or title, use LinkedIn's Post Inspector to refresh it; WhatsApp picks up changes for links it has not seen before, or after its cache expires.

## Preview locally

```bash
npx serve .
```

Then open http://localhost:3000.

## Deploy with GitHub and Vercel

1. Create a new GitHub repository and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "AstraScale AI website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<repo>.git
   git push -u origin main
   ```
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the defaults: Framework Preset **Other**, no build command, output directory `.` (the root).
4. Click **Deploy**.

After that, every push to `main` deploys to production, and every pull request gets its own preview link.

To use your own domain, open the project in Vercel, go to **Settings → Domains** and add `astrascale.ai`.

## Before going live

- Fill in the bracketed details in `privacy.html` and `terms.html` (company name, number, address, retention period), and have the legal text reviewed.
- If you add analytics or a cookie banner, update the Cookies section of the privacy policy.
