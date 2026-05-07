# CRM Panel

A full-stack CRM application built with Next.js. Users can sign up, create a personal template, manage clients, and view structured client summaries.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Auth**: JWT (jsonwebtoken) + bcryptjs, cookie-based sessions
- **Validation**: Zod
- **Database**: JSON file-based store (`data/db.json`) — lightweight and zero-config for local development

## Data Model

- **User**: `id`, `email`, `password_hash`, `created_at`
- **Template**: `id`, `user_id`, `specialization`, `work_style`, `default_sections`, `created_at`, `updated_at` (one per user)
- **Client**: `id`, `user_id`, `name`, `project_summary`, `goals`, `status`, `created_at`, `updated_at` (many per user)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Features

- **Authentication**: Sign up / Sign in with email and password
- **Template**: Define specialization, work style, and default sections
- **Clients**: Create, edit, delete, and list client records
- **Summary**: View a structured document per client combining template context + client details

## Architecture Decisions

- Used a JSON file store instead of Supabase/PostgreSQL to keep the project runnable immediately without external credentials, while keeping the data layer (`lib/db.ts`) easy to swap for a real SQL database later.
- JWT in HTTP-only cookies for simple session management.
- Server-side auth checks in both middleware and API routes for defense in depth.

## What I Would Improve With More Time

1. Swap the JSON file store for PostgreSQL/Supabase to support concurrent writes and deployment on serverless platforms.
2. Add loading skeletons, optimistic UI updates, and toast notifications for a snappier experience.
3. Add search, filtering, and pagination on the clients list.
