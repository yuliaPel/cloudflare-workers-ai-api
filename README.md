# Image Description AI API

AI-powered image analysis API using Cloudflare Workers AI and Llama 3.2 Vision. Generates SEO-optimized metadata including descriptions, alt text, keywords, and Schema.org markup.

## Features

- 🖼️ Image analysis with Llama 3.2 11B Vision
- 🎯 SEO optimization (focus keywords, alt text, filenames)
- 📊 Schema.org JSON-LD generation
- ⚡ Serverless on Cloudflare's edge network
- 🌍 CORS enabled

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/your-username/cloudflare-workers-ai-api.git
cd cloudflare-workers-ai-api
npm install

# 2. Login to Cloudflare
npx wrangler login

# 3. Accept Llama 3.2 license (one-time)
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run/@cf/meta/llama-3.2-11b-vision-instruct \
  -X POST \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -d '{ "prompt": "agree" }'

# 4. Run locally
npm run dev

# 5. Deploy
npm run deploy
```

## Configuration

### Get Cloudflare Credentials

**Account ID:**  
Dashboard → Workers & Pages → Account ID (right sidebar)

**API Token:**  
[Create Token](https://dash.cloudflare.com/profile/api-tokens) → Use template **"Edit Cloudflare Workers"**

Required permissions:
- Account → Workers Scripts → Edit
- Account → Workers AI → Edit
- User → Memberships → Read

### CI/CD (optional)

For automated deployments set these environment variables:

```bash
CLOUDFLARE_ACCOUNT_ID=your-account-id
CLOUDFLARE_API_TOKEN=your-api-token
```

## API Usage

### Request

```bash
POST https://your-worker.workers.dev

{
  "image": "data:image/png;base64,iVBORw0KGgo..."
}
```

### Response

```json
{
  "success": true,
  "description": "A modern office workspace with laptop and coffee...",
  "altText": "Modern office workspace with laptop",
  "tags": ["office", "workspace", "laptop"],
  "focusKeyword": "modern office workspace",
  "fileName": "modern-office-workspace.jpg",
  "title": "Modern Office Workspace",
  "schema": {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "name": "Modern Office Workspace",
    "description": "...",
    "keywords": "office, workspace, laptop"
  },
  "model": "@cf/meta/llama-3.2-11b-vision-instruct",
  "timestamp": "2026-04-02T12:34:56.789Z"
}
```

## Project Structure

```
src/
├── index.ts       # Entry point
├── ai.ts          # AI model calls
├── cors.ts        # CORS config
├── helpers.ts     # Utilities
└── prompt.ts      # AI prompts
```

## Scripts

```bash
npm run dev        # Local development
npm run deploy     # Deploy to production
npm run cf-typegen # Generate TypeScript types
```

## Documentation

- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)
- [Llama 3.2 Vision](https://developers.cloudflare.com/workers-ai/models/llama-3.2-11b-vision-instruct/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

## License

Open source. Llama 3.2 subject to [Meta License](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/LICENSE).
