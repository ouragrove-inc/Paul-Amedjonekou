# Paul Amedjonekou

French-language portfolio built with Astro, TypeScript and Tailwind CSS.

## Local development

Requires the Node.js version in `.nvmrc`.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run format:check
npm run check
npm run build
npx playwright install chromium
npm test
```

The tests run against `dist/`, so build first.

## Deployment

The site runs on Cloudflare Workers static assets, configured in `wrangler.jsonc`. To connect it once:

1. In the Cloudflare dashboard, open **Workers & Pages → Create application → GitHub** and select this repository.
2. Name the Worker `paul-amedjonekou`, with production branch `main`.
3. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.

Every merge to `main` then goes live. No Cloudflare token is needed in GitHub.

`public/_headers` blocks all scripts, so Cloudflare features that inject one, such as Web Analytics, will not work.

## Contributing

`main` only accepts pull requests with passing checks. Changes are planned in `openspec/`.

`.github/rulesets/protect-main.json` is a copy of the branch rules. GitHub does not read it: after editing it, the repository owner must update the ruleset under Settings → Rules.

This repository is public. Do not commit phone numbers, home addresses, original CVs, or photos of other people.
