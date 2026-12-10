# Neurosynth Hub — UI wireframes

A throwaway UI prototype for the Neurosynth Hub, published so it can be looked at and argued with.
It answers one question: **what should the Neurosynth Hub look like?**

**Live demo: https://neurostuff.github.io/neurostore-wireframes/**

Context: [neurostuff/neurostore#2025](https://github.com/neurostuff/neurostore/issues/2025)

## Read this before you judge it

- **Mock data only.** Nothing here talks to a real backend. Every number, study and story is invented.
- **Logged out only.** Sign-in does not work and is not meant to.
- **Desktop widths only.** It has not been looked at on a phone.
- **Throwaway.** This is a reference, not a branch anybody intends to merge. The reasoning is the
  deliverable; the code is scaffolding.

## What to look at

| Route | What it is |
|---|---|
| [`/`](https://neurostuff.github.io/neurostore-wireframes/) | Card index of every prototype below |
| [`/hub`](https://neurostuff.github.io/neurostore-wireframes/hub) | The Hub crossroads. Variants 9 and 10 are the two in contention; `?v=1..10` reaches the rest |
| [`/data-stories`](https://neurostuff.github.io/neurostore-wireframes/data-stories) | Gallery of AI-generated dashboards backed by neurostore data |
| [`/data-stories/contributions-per-institution`](https://neurostuff.github.io/neurostore-wireframes/data-stories/contributions-per-institution) | A data story detail page — deliberately styled nothing like the next one |
| [`/data-stories/cognitive-construct-atlas`](https://neurostuff.github.io/neurostore-wireframes/data-stories/cognitive-construct-atlas) | the other mock story, to show authors own the whole canvas |
| [`/agents`](https://neurostuff.github.io/neurostore-wireframes/agents) | Using Neurosynth from a coding agent. **Every command on this page is invented** and needs checking against each tool's own docs |
| [`/explore`](https://neurostuff.github.io/neurostore-wireframes/explore) | Term search over meta-analyses |
| [`/landing-proto`](https://neurostuff.github.io/neurostore-wireframes/landing-proto) | The reworked landing page |

## The open questions

1. **Hub variant 9 or 10?** 9 is a quiet crossroads on white; 10 is the landing hero carrying the
   Hub. This is the decision outstanding.
2. Is "Data stories" redundant in 9/10, appearing both as an intent column and in the carousel below?
3. Does `autoNIMA` survive? The tile is marked "working name - scope not settled".
4. Is an iframe sandbox the right containment for community-authored HTML, and is the floating
   provenance pill enough of a Neurosynth anchor?
5. The carousel needs a cap. 9 stories is 3 tidy pages; 50 would be 17 pages of dots.

## Where this came from

The source is a copy of `compose/neurosynth-frontend` from the
[neurostore](https://github.com/neurostuff/neurostore) monorepo, on the `2025-hub-prototype` branch.
It was copied rather than linked so this repo builds on its own. The two TypeScript SDKs under
`src/` are submodules there and plain files here.

Everything changed for this demo is there so the app can live under a sub-path: `base` and
`BrowserRouter basename` from `import.meta.env.BASE_URL`, the same prefix on the handful of absolute
`/static/` and `/config/` URLs, and `404.html` as a copy of `index.html` so deep links survive a
refresh.

## Running it locally

```bash
npm ci
npm run start:dev   # needs .env.dev; see .env.example
```

Or build exactly what GitHub Pages serves:

```bash
npm run build:pages && npx vite preview --mode pages
```
