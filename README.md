# Storybook 8 + React + Tailwind Example

Zero-code visual regression example using **Storybook 8**, **React 18**, **Tailwind CSS v4**, and **`get-snappy storybook`**.

## What It Demonstrates

- Zero-code story discovery from Storybook's static `index.json`
- Per-story overrides via `parameters.snappy`:
  - Custom mobile viewport & dark mode (`PricingCard/MobileDark`)
  - Masking dynamic timestamps (`StatusBanner/WarningWithMaskedTimestamp`)
  - Skipping stories (`PricingCard/SkippedLegacyVariant` with `skip: true`)

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```

Inspect `.snappy-dry-run/diagnostics.json` and `.snappy-dry-run/run1/` to review captured screenshots.

## Connect to Get Snappy in CI

This repository includes [`.github/workflows/snappy.yml`](.github/workflows/snappy.yml):

1. Create a project in [Get Snappy](https://get-snappy.com) and copy its API key.
2. Add `GET_SNAPPY_API_KEY` as a GitHub Actions repository secret (**Settings → Secrets and variables → Actions**).
3. Push to `main` to establish your baseline, then open a pull request (for example, tweak a story or style in `src/components/Button.tsx`) to see Get Snappy report visual diffs directly on the PR.

Without `GET_SNAPPY_API_KEY` configured (such as on fork PRs), the workflow automatically falls back to `npm run snappy:dry-run`.
