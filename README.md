# castlemill-landing

Landing page for CastleMill project.

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Building and exporting for S3

Build static files for export:

```bash
npm run build
```

`next.config.mjs` uses `output: "export"`, so `npm run build` generates the static site in `out/`.
You can upload the contents of `out/` to S3 for static hosting.

## Deploy script (S3)

Create a local env file first:

```bash
cp .env.example .env
```

Then set your real values in `.env` and deploy:

```bash
npm run deploy:s3
```

With CloudFront invalidation (uses `CLOUDFRONT_DISTRIBUTION_ID` from `.env`):

```bash
npm run deploy:s3:cdn
```

The script auto-loads `.env`, defaults to AWS profile `personal`, and only invalidates CloudFront when running `deploy:s3:cdn`.
