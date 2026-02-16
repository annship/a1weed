# A-1 Weed Control Website (`a1weed`)

Production marketing site for A-1 Weed Control built with Next.js App Router.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- React Hook Form + Zod validation
- Resend email notifications
- Cloudflare Turnstile bot protection

## Requirements

- Node.js `22.14.0` (see `.node-version`)
- npm `10+`

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

## Environment variables

Copy `.env.example` to `.env.local` and set values:

- `RESEND_API_KEY` - API key for Resend
- `CONTACT_EMAIL` - destination email for new quote notifications
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` - Cloudflare Turnstile site key (public)
- `TURNSTILE_SECRET_KEY` - Cloudflare Turnstile secret key (server)

## Lead flow

`QuoteForm` -> `POST /api/contact` -> server validation -> Turnstile verification -> append lead record to `data/submissions.jsonl` -> send notification email.

Customer confirmation email is best-effort and does not block successful lead submission.

## Quality checks

```bash
npm run lint
npm run build
```

## Deploying to Render

This repo includes `render.yaml` using Next.js standalone output.

Key Render env vars:

- `NODE_VERSION=22.14.0`
- `RESEND_API_KEY`
- `CONTACT_EMAIL`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

Start command in Render:

```bash
node .next/standalone/server.js
```
