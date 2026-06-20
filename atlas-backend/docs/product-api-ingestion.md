# Product API and ingestion contract

## Public Product API

- `GET /api/v1/products`
- `GET /api/v1/products/:slug`
- `GET /api/v1/products/compare?a=<slug>&b=<slug>`
- `GET /api/v1/products/featured`

List filters: `startupId`, `category`, `pricingModel`, `page`, and `limit`.

## Protected admin API

- `POST /api/v1/admin/products`
- `PATCH /api/v1/admin/products/:id`
- `DELETE /api/v1/admin/products/:id`

These routes require `Authorization: Bearer <ADMIN_TOKEN>`. They are internal administration
routes and must not be called by crawlers.

## Crawler ingestion API

Data pipelines submit Product records to:

```text
POST /api/v1/ingestion/submit
Authorization: Bearer <INGESTION_TOKEN>
Content-Type: application/json
```

Example:

```json
{
  "schemaVersion": "1.0",
  "recordType": "PRODUCT",
  "source": {
    "name": "OpenAI Product Page",
    "url": "https://openai.com/chatgpt",
    "isOfficial": true,
    "credibilityScore": 0.98
  },
  "content": {
    "startupSlug": "openai",
    "name": "ChatGPT",
    "slug": "chatgpt",
    "description": "A conversational AI assistant.",
    "about": "ChatGPT helps users write, learn, analyse, and create.",
    "website": "https://chatgpt.com",
    "logoUrl": "https://example.com/chatgpt.png",
    "category": "AI Assistant",
    "pricingModel": "FREEMIUM",
    "launchDate": "2022-11-30",
    "screenshotUrls": [],
    "features": ["Chat", "File analysis"],
    "sourceUrl": "https://openai.com/chatgpt",
    "confidenceScore": 0.96,
    "rawValues": {
      "pricing": "Free and paid plans"
    }
  },
  "relatedEntities": [
    {
      "entityType": "STARTUP",
      "entityName": "OpenAI"
    }
  ],
  "extractedClaims": [],
  "collectedAt": "2026-06-20T10:05:00Z"
}
```

The crawler should normally provide `startupSlug`; it does not need to know internal database
IDs. The backend resolves the slug to `startupId`. `startupId` and `startupName` remain accepted
as alternatives, but at least one startup identity field is required.

`confidenceScore` uses the shared decimal scale from `0` to `1`, not a percentage from `0` to
`100`. Pricing must be `FREE`, `FREEMIUM`, `PAID`, or `ENTERPRISE`.

Products are deduplicated by slug. A new slug creates a Product; a repeated slug updates the
existing Product and revives it if it was previously soft-deleted.
