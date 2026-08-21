# CampaignPilot AI

CampaignPilot AI is a professional AI-powered SaaS portfolio project for planning, generating, organizing, and exporting social media campaign packages.

## Key Features

- Premium responsive SaaS landing page with light and dark mode
- Email/password authentication with Auth.js credentials and a seeded demo login
- Protected dashboard layout with sidebar, top bar, search, theme switcher, notifications placeholder, and user profile
- Brand profiles with create, edit, delete, view, validation, platform preferences, and reusable brand context
- Five-step campaign creation wizard powered by React Hook Form and Zod
- Server-side AI generation route with provider abstraction and OpenAI-ready integration
- Demo AI fallback when `OPENAI_API_KEY` is not configured
- Editable campaign result page with captions, hashtags, CTAs, content ideas, visual suggestions, posting recommendations, tips, copy actions, favorites, regeneration, duplication, deletion, TXT export, and JSON export
- Campaign history with search, filters, sorting, table/grid views, actions, statuses, and pagination
- Reusable template gallery with prefilled campaign flow links
- Internal workspace analytics using Recharts
- Settings page with persisted appearance and AI defaults
- Prisma schema for PostgreSQL with users, brands, campaigns, generated campaign data, templates, preferences, and activity logs

## Screenshots

Add screenshots here after deploying or capturing the local UI:

- Landing page
- Dashboard overview
- Campaign creation wizard
- Campaign result page

## Tech Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- shadcn/ui-style component primitives
- Lucide icons
- Auth.js / NextAuth credentials
- Prisma ORM
- PostgreSQL
- Zod
- React Hook Form
- Recharts
- next-themes
- OpenAI Responses API-ready service layer

## Architecture

```text
app/
  (auth)/
  api/
  dashboard/
components/
  analytics/
  auth/
  brand/
  campaign/
  dashboard/
  layout/
  marketing/
  settings/
  templates/
  ui/
hooks/
lib/
  auth/
  db/
  validation/
services/
  ai/
prisma/
types/
```

The AI integration is isolated under `services/ai`. React components call the backend route at `app/api/campaigns/generate/route.ts`; API keys never reach the browser.

## AI Integration

Set `OPENAI_API_KEY` to enable OpenAI-backed campaign generation. Without a key, the app uses a deterministic demo provider so recruiters and reviewers can still test the end-to-end workflow.

Expected AI output is validated with Zod:

```ts
{
  campaignTitle,
  campaignSummary,
  marketingAngle,
  targetAudienceInsight,
  captions,
  hashtags,
  callsToAction,
  contentIdeas,
  visualSuggestions,
  postingRecommendations,
  campaignTips
}
```

## Installation

```bash
npm install
```

## Environment Variables

Copy `.env.example` into `.env.local` and update values:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/campaignpilot?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace-with-a-secure-random-secret"
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-4.1-mini"
```

## Database Setup

Generate the Prisma client:

```bash
npm run db:generate
```

Create a migration after configuring a PostgreSQL database:

```bash
npm run db:migrate
```

Seed the demo user:

```bash
npm run db:seed
```

Demo login:

```text
demo@campaignpilot.ai
demo-password
```

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Deployment

The project is prepared for Vercel. Configure these environment variables in Vercel:

- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

Use Neon or Supabase for PostgreSQL. Run Prisma migrations before production traffic.

For a portfolio demo without a production database, the seeded demo workspace
can run with JWT sessions and local demo data. For any database-backed
production deployment, set `DATABASE_URL` and a strong `NEXTAUTH_SECRET`.
On Vercel, `NEXTAUTH_URL` should be the deployed HTTPS URL if configured; do
not leave it set to `http://localhost:3000`.

## Future Improvements

- Organization workspaces and team roles
- Google OAuth
- PDF export
- Billing and plan limits
- Real social platform publishing integrations
- Server-side campaign CRUD connected to Prisma for every demo action
- Background generation queue and usage metering

## Author

Portfolio project by your name.
