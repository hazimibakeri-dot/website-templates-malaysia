# Deploy to Cloudflare Pages

> This repository is **not** deployed to Cloudflare Pages. These steps are for you, on your own account.

## Option A — direct upload (no Git)

1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Choose **Create → Pages → Upload assets**.
3. Give the project a name, for example `my-shop-site`.
4. Upload one template folder. Its `index.html` must be at the top level of what you upload.
5. Click **Deploy**. The site is served at `https://my-shop-site.pages.dev`.

## Option B — connect a Git repository

1. Push your edited template, or a fork of this repository, to GitHub.
2. In **Workers & Pages → Create → Pages → Connect to Git**, select the repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` for the whole repository, or `templates/02-restaurant-cafe` for a single template
4. Click **Save and Deploy**. Every push to `main` redeploys automatically.

## Custom domain (optional)

In the Pages project, open **Custom domains → Set up a domain** and follow the instructions.

## Notes

- No build step, environment variables or functions are needed.
- Before going live, set `demoMode: false` only after adding your real WhatsApp number.
