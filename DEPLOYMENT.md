# Deployment guide

The site deploys through `.github/workflows/deploy-pages.yml` whenever `main` is updated.

## GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open the **Actions** tab and confirm that `Deploy to GitHub Pages` succeeds.

The build uses relative Vite asset paths, so it works at both:

- `https://soheil78ai.github.io/Soheil-link-hub/`
- `https://go.soheilai.com/`

The committed `public/CNAME` file tells GitHub Pages to use `go.soheilai.com` after DNS is ready.

## Custom domain DNS

At the DNS provider for `soheilai.com`, create this record:

| Type | Host/Name | Target | TTL |
| --- | --- | --- | --- |
| CNAME | `go` | `soheil78ai.github.io` | Automatic or 3600 |

Remove any conflicting `A`, `AAAA`, or `CNAME` record for the `go` host. DNS propagation can take time.

After the CNAME resolves:

1. Return to **Settings → Pages**.
2. Set the custom domain to `go.soheilai.com` if GitHub has not already detected the committed CNAME.
3. Wait for GitHub's DNS check to pass.
4. Enable **Enforce HTTPS**.
5. Verify `https://go.soheilai.com/` in a private browser window.

Do not change the canonical URL to the temporary GitHub Pages URL. The temporary URL is an alternate deployment address; the intended canonical production identity is the custom domain.

## Local production verification

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```
