# CodeClimb

CodeClimb is a Python practice platform built with Next.js and Supabase. The first release focuses on multiple-choice practice, clear explanations, and learner progress.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable key. Server-only import credentials are documented with the import script and must never use a `NEXT_PUBLIC_` prefix.

## Database

Schema changes live in `supabase/migrations`. The question import script reads the validated JSONL bank and uploads records in batches while preserving draft status.
