# Nalar homepage prototype

Local Next.js, TypeScript and CSS Modules build. This workspace contains one homepage, sample workflows and local assets. The live site supplies the linked platform, journal, cases, terms, privacy and waitlist pages. No CRM, deployment, analytics, database, API credentials or lead submission is included.

## Preview

The production preview is served on [127.0.0.1:3128](http://127.0.0.1:3128/). To restart it after closing the session, use Node 24 and npm.

```sh
npm ci
npm run build
npm start -- --hostname 127.0.0.1 --port 3128
```

For development, run `npm run dev -- --hostname 127.0.0.1 --port 3127`.

The hero runs automatically when visible. The reduced-motion version shows the approval request immediately. Choose **See agents in action** for the [warehouse walkthrough](http://127.0.0.1:3128/#how-it-works). Use the three product selectors to inspect the stock record, proposed transfer and approval requirement. The [movie](docs/previews/Nalar.mp4) shows a single run.

## Verification

With the production preview running and Google Chrome installed, use these commands.

```sh
npm run typecheck
npm test
bash scripts/lab.sh
```

The browser tests refresh the reference images under docs/previews. Lighthouse writes JSON to .test-results. Set the URL environment variable to test a different local address. Regenerate the static fallback and section illustrations with `npm run art` after changing the point geometry in lib/field.mjs.

## Handoff

- [Research and homepage audit](docs/AUDIT.md)
- [Product brief](PRODUCT.md)
- [Visual system](DESIGN.md)
- [Verification and previews](docs/QA.md)

Nalar's wordmark, integration logos and industry photographs came from the [existing website](https://nalarx.com/). Third-party marks belong to their respective owners. The three original illustrations use procedural 3D point clouds. [Watch the hero animation](docs/previews/Portraits.mp4). The warehouse example and localized briefing adapt the Roll and Stream components from [Stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow), with license and notices in components/stage. The other installed skill is [Review Animations](https://github.com/emilkowalski/skills/tree/8660acef2380863cd8a6f40febd208e4f396d0d2/skills/review-animations). Neither skill needs to be installed to run the homepage.
