# Deploy to GitHub Pages

> This repository does **not** have GitHub Pages enabled. These steps are for you, on your own repository.

## Option A — publish one template as your website

1. Create a new public repository on GitHub, for example `my-shop-site`.
2. Upload the **contents** of one template folder (for example everything inside `templates/02-restaurant-cafe/`) to the root of that repository. `index.html` must be at the top level.
3. Edit `config.js`: real details, then `demoMode: false`.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Source: Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
6. After a minute or two, your site is available at `https://<your-username>.github.io/my-shop-site/`.

## Option B — publish the whole showcase from a fork

1. Fork this repository.
2. In your fork, go to **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`.
3. The showcase is served at `https://<your-username>.github.io/website-templates-malaysia/`. Each template is under `/templates/<folder>/`.

## Custom domain (optional)

In **Settings → Pages → Custom domain**, enter your domain and follow GitHub's DNS instructions. Enable **Enforce HTTPS** when it becomes available.

## Notes

- All paths are relative, so the templates work from a sub-path such as `/my-shop-site/`.
- GitHub Pages sites are public. Never put secrets in `config.js`.
