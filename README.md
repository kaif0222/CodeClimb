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

Schema changes live in `supabase/migrations`. The initial migration creates:

- `topics` for the 20 curriculum areas.
- `questions` for learner-visible content and four choices. Learners can read published rows only.
- `question_answer_keys` for correct answers and explanations. This table is restricted to the server role.

The 3,000-question source file is kept out of Git. Prepare CSV files for the Supabase dashboard from the JSONL source:

```bash
node scripts/prepare-question-import.mjs ./python_mcqs_3000.jsonl ./.question-import
```

The script validates sequential IDs, required fields, the difficulty and answer-key totals, topic consistency, and all four options and explanations. It writes `topics.csv`, `questions.csv`, and `question_answer_keys.csv` to `.question-import/` by default. Import them in that order using Supabase Table Editor. The question set stays in `draft` status; publish reviewed questions in a later step.

Twelve source choices are blank. The importer makes these explicit in its generated CSVs: one empty-string literal becomes `''`, and eleven code-output distractors become `No output`. The original JSONL is left untouched.
