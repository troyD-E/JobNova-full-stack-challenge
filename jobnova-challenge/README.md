# JobNova Challenge — Full Stack Submission

A full-stack implementation of the JobNova challenge, consisting of:

- a React + TypeScript + Vite frontend
- a Node.js + TypeScript + Playwright backend automation module
- a clean architecture with session persistence, job search automation, and status tracking

This README explains how the project works, how to run it, and how the backend automation fulfills the challenge requirements.

## Project Structure

```text
jobnova/
├── frontend/               # React + Vite + Tailwind UI
│   ├── src/
│   │   ├── components/     # Sidebar, RightPanel, JobCards, Detail Sections
│   │   ├── pages/          # Home, JobDetail
│   │   └── data/           # Mock job data
│   └── index.html
│
└── backend/                # Node.js + TS + Playwright automation
    ├── src/
    │   ├── automation/     # indeedClient.ts (main automation logic)
    │   ├── session/        # sessionManager.ts (persistent login)
    │   ├── tracking/       # applicationTracker.ts (JSON logging)
    │   └── config/         # profile.json (user info)
    ├── sessions/           # Playwright persistent session storage
    └── applications.json   # Logged application statuses
```

## Frontend Overview

The frontend is a fully responsive JobNova UI built with:

- React + TypeScript
- Vite
- TailwindCSS
- modular components
- responsive desktop and mobile layouts
- dynamic job detail view
- right-side match panel on desktop

### Key Features

- sidebar navigation on desktop
- mobile top bar and dropdown menu
- clickable job cards
- detailed job view covering qualifications, required skills, preferred skills, responsibilities, benefits, and company info
- responsive layout across desktop and mobile

To run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Backend Overview

The backend is a Playwright-powered automation module that:

- uses a persistent browser session
- detects login state
- allows manual verification for Cloudflare, SMS, or CAPTCHA checks
- searches jobs dynamically using profile.json
- selects a small number of relevant jobs
- detects Indeed Apply vs. external apply flows
- skips external/company-site applications
- fills basic application fields
- uploads a resume
- navigates multi-step forms
- submits applications when possible
- logs statuses to applications.json

### Technologies

- Node.js
- TypeScript
- Playwright
- persistent browser context
- JSON-based tracking

## Session Management

The backend uses Playwright’s persistent browser context so the user can stay signed in across runs.

```text
backend/sessions/indeed/
```

This stores:

- cookies
- login state
- session tokens

### How login works

1. First run: Playwright opens a real browser window.
2. You log in manually.
3. The session is saved.
4. Future runs reuse the same browser state.
5. If verification appears, it is completed manually before continuing.

This keeps the workflow compliant with the challenge rules.

## Job Search Logic

The search URL is dynamically built from the profile configuration in profile.json:

```json
{
  "preferences": {
    "keywords": ["software engineer", "developer", "frontend"],
    "location": "remote"
  }
}
```

The backend:

- builds a query from the user profile
- navigates to Indeed job listings
- collects relevant job cards
- selects a small batch of candidates to review

## Auto-Apply Workflow

The automation module:

- detects “Apply Now” flows
- skips apply-on-company-site jobs
- fills basic information
- uploads the resume
- handles multi-step forms when available
- pauses for manual verification when required
- submits the application if permitted
- logs outcomes to a JSON status file

### Logged Statuses

- submitted
- failed
- skipped
- manual_action_required

All entries are saved under:

```text
backend/applications.json
```

## profile.json

Your personal details are stored in the profile config file so the automation stays configurable and reusable:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "phone": "555-555-5555",
  "resume": "./resume.pdf",
  "preferences": {
    "keywords": ["software engineer", "developer", "frontend"],
    "location": "remote"
  }
}
```

This keeps the application logic flexible and easy to adapt.

## Running the Backend

```bash
cd backend
npm install
npm run dev
```

### Expected flow

- first run: browser opens and the user logs in manually
- session is saved locally
- future runs: automation can continue with the saved session
- verification prompts are handled manually before continuing

## Limitations (Intentional and Required)

This automation does not:

- bypass Cloudflare
- bypass CAPTCHA checks
- automate Google login
- apply through external ATS systems such as Workday, Greenhouse, or Lever
- scrape beyond the scope needed for the challenge
- use hacks, spoofing, or fingerprint manipulation

This is intentional and required by the challenge rules.