# Zwift Solutions — Corporate Website

Enterprise marketing site for Zwift Solutions Pvt. Ltd., built with Next.js 15 (App Router),
TypeScript, Tailwind CSS and Framer Motion.

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example`. Key variables:

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — single source of truth for every WhatsApp CTA on the site.
- `SMTP_*` — SMTP credentials used by `/api/enquiry` to email new consultation requests.
- `ENQUIRY_NOTIFICATION_EMAIL` — inbox that receives enquiry notifications.
- `CRM_WEBHOOK_URL` / `CRM_API_KEY` — optional, forwards each enquiry to a CRM webhook.

## Enquiry Pipeline

Submitting the Contact page form or the Book a Site Survey modal:

1. Validates input with `zod` (`src/lib/enquiry-schema.ts`).
2. Posts to `POST /api/enquiry`, which persists the enquiry to `.data/enquiries.jsonl` and
   emails the sales inbox via `nodemailer` (skipped gracefully if SMTP isn't configured).
3. Redirects to WhatsApp with a pre-filled message built from the same form data.

## Project Structure

- `src/app` — routes (App Router), one folder per page, plus `api/enquiry`.
- `src/components` — layout chrome, home page sections, shared UI primitives.
- `src/data` — typed content (solutions, industries, projects, blog, testimonials, etc.).
- `src/lib` — site config, WhatsApp message builder, schema.org helpers, mailer, enquiry store.

## Build

```bash
npm run build
npm start
```
