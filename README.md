# JobSathi - Job Portal Website

JobSathi is a full-stack job portal web application where candidates can discover jobs, save openings, apply with resumes, and track applications. Recruiters can post jobs, add companies, manage hiring status, and review candidate applications.

## Features

- Candidate and recruiter role onboarding with Clerk user metadata
- Protected job portal routes for authenticated users
- Job search by title with filters for Indian states and companies
- Candidate job saving and saved jobs page
- Candidate job application flow with resume upload
- Recruiter job posting with Markdown requirements editor
- Recruiter company creation with company logo upload
- Recruiter dashboard for created jobs and received applications
- Hiring status toggle for opening or closing jobs
- Application status management
- Dark theme UI built with reusable components

## Tech Stack

- React 19
- Vite
- React Router
- Clerk authentication
- Supabase database and storage
- Tailwind CSS
- Radix UI primitives
- React Hook Form and Zod validation
- UIW Markdown editor
- Lucide React icons

## Main Pages

- `/` - Landing page with company carousel, call-to-action buttons, and FAQ
- `/onboarding` - Role selection for candidates and recruiters
- `/jobs` - Job listings, search, and filters
- `/job/:id` - Job details, apply flow, hiring status, and applications
- `/post-job` - Recruiter-only job posting form
- `/my-jobs` - Recruiter created jobs or candidate applications
- `/saved-jobs` - Candidate saved jobs

## Project Structure

```text
src/
  api/              Supabase API helpers for jobs, companies, and applications
  components/       Reusable app components and UI primitives
  data/             Static company and FAQ data
  hooks/            Custom hooks such as useFetch
  layouts/          App layout wrapper
  lib/              Shared utilities
  pages/            Route-level page components
  utils/            Supabase client setup
```

## Environment Variables

Create a `.env` file in the project root and add:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

The app also expects Supabase tables and storage buckets for:

- `jobs`
- `companies`
- `applications`
- `saved_jobs`
- `resumes` storage bucket
- `company-logo` storage bucket

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Deployment

This project includes Vercel configuration and can be deployed to Vercel. Add the same environment variables in the Vercel project settings before deploying.

## Notes

- Recruiter-only pages check `user.unsafeMetadata.role === "recruiter"`.
- Candidate users are redirected toward job browsing and application tracking.
- Supabase storage is used for resume uploads and company logo uploads.
