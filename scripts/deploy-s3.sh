#!/usr/bin/env bash

set -euo pipefail

# Avoid AWS CLI pager hangs in non-interactive shells.
export AWS_PAGER=""

# Load environment file when present.
if [[ -f ".env" ]]; then
  # shellcheck disable=SC1091
  source ".env"
fi

AWS_PROFILE="${AWS_PROFILE:-personal}"
S3_BUCKET="${S3_BUCKET:-}"
CLOUDFRONT_DISTRIBUTION_ID="${CLOUDFRONT_DISTRIBUTION_ID:-}"
CLOUDFRONT_DISTRIBUTION_IDS="${CLOUDFRONT_DISTRIBUTION_IDS:-${CLOUDFRONT_DISTRIBUTION_ID}}"
INVALIDATE_CDN="${INVALIDATE_CDN:-false}"

if [[ -z "${S3_BUCKET}" ]]; then
  echo "Error: S3_BUCKET is required."
  echo "Set it in .env or run:"
  echo "  S3_BUCKET=my-landing-bucket pnpm deploy:s3"
  exit 1
fi

echo "Building static site..."
pnpm build

echo "Syncing ./out to s3://${S3_BUCKET} with profile ${AWS_PROFILE}..."
aws s3 sync out/ "s3://${S3_BUCKET}" --delete --profile "${AWS_PROFILE}"

# Upload extensionless copies of exported HTML routes (e.g. /curriculum, /tetris, /coming-soon)
# so direct loads, refreshes, and fallback hard navigations return 200 HTML instead of S3 Access Denied.
for html_file in out/*.html; do
  route="$(basename "${html_file}" .html)"
  if [[ "${route}" == "index" || "${route}" == "404" || -d "out/${route}" ]]; then
    continue
  fi
  echo "Uploading extensionless route /${route}..."
  aws s3 cp "${html_file}" "s3://${S3_BUCKET}/${route}" \
    --content-type "text/html; charset=utf-8" \
    --profile "${AWS_PROFILE}"
done

if [[ "${INVALIDATE_CDN}" == "true" ]]; then
  if [[ -z "${CLOUDFRONT_DISTRIBUTION_IDS}" ]]; then
    echo "Error: CLOUDFRONT_DISTRIBUTION_ID (or CLOUDFRONT_DISTRIBUTION_IDS) is required when INVALIDATE_CDN=true."
    echo "Set it in .env (comma-separated for multiple distributions) or run:"
    echo "  CLOUDFRONT_DISTRIBUTION_ID=E123EXAMPLE,E456EXAMPLE pnpm deploy:s3:cdn"
    exit 1
  fi

  IFS=',' read -r -a RAW_DISTRIBUTION_IDS <<< "${CLOUDFRONT_DISTRIBUTION_IDS}"
  INVALIDATED_ANY=false
  for raw_id in "${RAW_DISTRIBUTION_IDS[@]}"; do
    dist_id="${raw_id//[[:space:]]/}"
    if [[ -z "${dist_id}" ]]; then
      continue
    fi

    echo "Creating CloudFront invalidation for ${dist_id}..."
    INVALIDATION_ID="$(aws cloudfront create-invalidation \
      --distribution-id "${dist_id}" \
      --paths "/*" \
      --profile "${AWS_PROFILE}" \
      --no-cli-pager \
      --query "Invalidation.Id" \
      --output text)"
    echo "Invalidation created for ${dist_id}: ${INVALIDATION_ID}"
    INVALIDATED_ANY=true
  done

  if [[ "${INVALIDATED_ANY}" != "true" ]]; then
    echo "Error: No valid CloudFront distribution IDs found in CLOUDFRONT_DISTRIBUTION_IDS."
    exit 1
  fi
fi

echo "Deploy complete."
