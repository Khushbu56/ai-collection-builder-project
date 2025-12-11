AI-Assisted Collection Builder

A React + TypeScript implementation of an AI-powered collection creation wizard, built using Vite, React Router 7, TanStack Query, and Tailwind CSS 4.

🎯 What It Does

Users can:

Choose a collection type

Provide intent (e.g., “Wedding gift for Sarah”)

View AI-generated templates with suggested amounts

Customize and save a collection

Example: “Baby shower” → pastel-themed templates with preset amounts.

⚡ Quick Start
npm install --force
npm run dev


Frontend: http://localhost:5173

🔐 Authentication (Login / Logout)

The project includes a basic authentication flow:

Login

Email + password form

On success → session token stored in localStorage

Redirects to /dashboard

Logout

Clears session token

Redirects to /login

Protected Routes

Dashboard, Wizard, and related pages require login:

<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>


Unauthorized users are redirected to /login.

Mock Auth API

📁 What's Included
File/Folder	Purpose
src/	Main application code
mock-api/server.js	Mock AI + Auth API (Express)
tests/	Playwright E2E tests
src/__tests__/	Vitest unit tests
ARCHITECTURE.md	High-level project structure
QUICKSTART.md	Setup steps
🏗️ Architecture Overview
React App (Vite)
│
├── Dashboard (collection type cards)
└── Wizard (3 steps)
     ├─ Step 1: User input + suggestion chips
     ├─ Step 2: Template preview
     └─ Step 3: Customization

Mock API (Express)
│
├─ POST /api/ai/generate-collection
└─ POST /api/auth/login

🛠️ State Management
Layer	Tool
Routing	React Router 7 (`?step=input
Form	Formik + Yup
Server State	TanStack Query
UI State	React Hooks
🧪 Testing
Playwright (E2E)
npm run test:e2e


Covers:

Login flow

Prompt → template preview → selection

Error + retry handling

Wizard navigation

Vitest (Unit)
npm run test


Covers:

Component rendering

Form validation

Basic logic

🚀 Build & Preview
npm run build
npm run preview

📚 File Guide
src/
├── App.tsx
├── main.tsx
├── auth/               # Login, Logout, ProtectedRoute
├── components/
│   ├── Layout.tsx
│   └── wizard/
├── pages/
│   ├── DashboardPage.tsx
│   └── WizardPage.tsx
└── lib/
    └── designTokens.ts

📞 Support

Setup help: QUICKSTART.md

Design / architecture: ARCHITECTURE.md

Tests: /tests + /src/__tests__/

Run the project:
npm install --force && npm run dev

Stack: React 19 • TypeScript 5.3 • Vite 5.4 • Tailwind CSS 4 • TanStack Query v5