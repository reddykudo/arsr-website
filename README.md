# ARSR Website

Public information at https://www.arsr.shop. The existing byw wordmark and palette are preserved. This static React application has no backend, payment, authentication, storage or API dependency.

- src/main.tsx renders /, /about, /how-it-works and /faq from the product overview and public flow. No approved contact, terms or privacy copy was available.
- src/style.css contains the responsive layout. public/_headers denies network API access and framing.
- VITE_CONTRIBUTOR_APP_URL is an absolute link to the public username form. Development uses http://127.0.0.1:5174 and production uses https://contributor.arsr.shop.
- Local Vite runs at http://127.0.0.1:5173. tests/site.spec.js checks navigation, reloads, cross-site links and network activity on desktop and mobile widths.

## Development and checks

Use Node.js 24 with npm. Run these commands from this repository root.

```sh
npm ci
npx playwright install chromium --only-shell
npm run typecheck
npm run lint
npm run test
npm run build
npm run dev
```

The checked-in .env.development and .env.production contain only browser-safe settings. See .env.example and .env.production.example. Override locally with .env.development.local. Never put secrets into VITE_ variables. Production output is dist. Vite preview is a local check only.

## Independent GitHub and Pages deployment

After approval, sign in to GitHub CLI and run the following once in this new Git root. Review staged paths before committing.

```sh
git add .
git diff --cached --stat
git commit -m "Initial public frontend"
gh repo create arsr-website --private --source=. --remote=origin --push
```

1. Open Cloudflare Workers & Pages → Create application → Pages → Import an existing Git repository. Authorize just arsr-website and select main.
2. Name the Pages project arsr-website. Use React (Vite) or custom settings, repository root, npm run build and dist. Use NODE_VERSION=24. For strict clean installation set SKIP_DEPENDENCY_INSTALL=true and use npm ci && npm run build instead.
3. Set the documented environment values, save and deploy. Verify the preview before assigning a domain. Keep the default Pages SPA fallback with no top-level 404.html or catch-all redirect. Test nested routes directly and after refresh.
4. Under Custom domains → Set up a custom domain, enter www.arsr.shop. Review conflicting routes and DNS before confirming. Verify HTTPS, static assets and headers. Roll back via the previous Pages deployment or restore the prior DNS mapping if migrating an existing hostname.

References [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) and [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).
