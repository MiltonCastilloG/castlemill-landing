# castlemill-landing

Landing page for CastleMill project.

## Getting started

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Then open `http://localhost:3000` in your browser.

## Building and exporting for S3

Build static files for export:

```bash
pnpm build
```

`next.config.mjs` uses `output: "export"`, so `pnpm build` generates the static site in `out/`.
You can upload the contents of `out/` to S3 for static hosting.

## Deploy script (S3)

Create a local env file first:

```bash
cp .env.example .env
```

Then set your real values in `.env` and deploy:

```bash
pnpm deploy:s3
```

With CloudFront invalidation (uses `CLOUDFRONT_DISTRIBUTION_ID` or `CLOUDFRONT_DISTRIBUTION_IDS` from `.env`; comma-separated lists are supported):

```bash
pnpm deploy:s3:cdn
```

The script auto-loads `.env`, defaults to AWS profile `personal`, and only invalidates CloudFront when running `deploy:s3:cdn`.
