# AstraScale AI website

A static website: plain HTML, no build step. Fonts load from Google Fonts.

## Pages

| File | URL |
| --- | --- |
| `index.html` | `/` |
| `about.html` | `/about` |
| `privacy.html` | `/privacy` |
| `terms.html` | `/terms` |
| `404.html` | shown for any unknown URL |

`vercel.json` turns on clean URLs (no `.html`) and adds basic security headers.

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
