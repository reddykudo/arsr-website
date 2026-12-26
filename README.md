# ARSR official website

Independent read-only site for https://www.arsr.shop. React and TypeScript render the homepage during the Vite build. The output is static HTML, CSS, local fonts, artwork and a small navigation script. No backend, authentication, provider keys, analytics or payment requests are needed.

## Develop and verify

Use Node 24 and npm from this repository root.

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev
```

Open http://127.0.0.1:5173. In another terminal run the following.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

- src/main.tsx holds the page sections and FAQ. src/Previews.tsx contains fictional examples. Amounts illustrate the interface and are not pricing commitments.
- src/navigation.ts enhances native menu keyboard behavior. src/style.css uses bundled DM Sans and Lora. The corresponding licenses are in public.
- vite.config.mjs renders React at build time. scripts.mjs generates static entries for /about, /how-it-works and /faq that forward to their homepage anchors. A real 404 page handles unknown URLs.
- The test build uses test-results-build with the contributor link enabled, separate from dist. Development also enables the link. Production defaults to a back-to-top link until the contributor domain is available.
- Set VITE_CONTRIBUTOR_APP_URL to the public contributor origin and VITE_CONTRIBUTOR_LINK_ENABLED=true only after verifying the destination. Redeploy when changing these public build values. Never put secrets into VITE_ variables.

## Cloudflare Pages

1. In Workers & Pages select Create application, continue to Pages and import the Git repository reddykudo/arsr-website. A separate Worker is unnecessary.
2. Use project arsr-website, production branch main, repository root, Node 24, npm run build and output directory dist. Use the checked-in public defaults. No Wrangler deploy command or service bindings are required.
3. Test the deployment preview, keyboard navigation, redirects, 404, images and response headers. Under Custom domains attach www.arsr.shop, review DNS conflicts and verify HTTPS before announcing the site.
4. Check that the live contributor page works before enabling its footer link. Check canonical URLs, sitemap and social preview on the final hostname. Use a previous Pages deployment for rollback.

## Verification and publication dependencies

Local verification on 2026-12-22 used Node 24.24, Chromium 161 and Lighthouse 13.9.1. Installation, typecheck, lint and production build passed. All eight Playwright cases passed, including widths 320, 375, 390, 768, 1024, 1440 and 1920. The final mobile Lighthouse run on local Vite preview scored 100 for performance, accessibility, best practices and SEO. LCP was 1.2 seconds, CLS 0.001 and total blocking time 0 ms. These are local lab observations. Check the deployed domain separately and conduct manual assistive technology testing before asserting WCAG conformance.

The owner has approved the public support email. Confirm contributor onboarding, refund, dispute and settlement policies before commercial launch. The current site labels planned dashboard capabilities and provides no signup or payment action. Confirm these details before enabling any payment promotion.

## Policy pages

Run `npm run dev` to review /privacy, /terms and /data-deletion. The standard build
includes the three static pages, footer links and sitemap entries. The public support
address is shared by the FAQ, footer and policies in src/Policies.tsx. After deployment
verify each clean URL returns its own content before entering URLs in Meta.
