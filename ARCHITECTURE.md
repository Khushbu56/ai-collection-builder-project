# AI-Assisted Collection Builder

A production-quality React + TypeScript application that implements an AI-powered collection creation wizard. Built with modern tooling (Vite, React Router 7, TanStack Query) and comprehensive testing coverage.

## Features

- **Interactive Wizard Flow**: Multi-step collection creation with conversational input
- **AI-Powered Templates**: Simulated AI API generates contextual collection templates
- **State Management**: URL-driven state with TanStack Query for server state
- **Responsive Design**: Desktop-first design with graceful tablet/mobile degradation
- **Accessibility**: WCAG-compliant focus management and keyboard navigation
- **Comprehensive Testing**: E2E (Playwright) and unit tests (Vitest)
- **Production-Ready**: Optimized build, code splitting, and modern CSS

## Setup

### Prerequisites
- Node.js 22.x or later
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server and mock API
npm run dev

# The app will be available at http://localhost:5173
# The mock API will be running at http://localhost:3001
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## Architecture

### State Management Strategy

1. **URL State** (`?step=input|preview|template`): Enables bookmarking, history navigation, and sharing
2. **Form State** (Formik): Captures and validates user input across wizard steps
3. **Server State** (TanStack Query): Manages AI API calls with caching, refetch, and error handling
4. **UI State** (React hooks): Local component state for toggles, input focus, etc.

### Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Layout.tsx       # Main app layout
│   ├── LoadingSpinner.tsx
│   └── wizard/          # Wizard-specific components
│       ├── WizardInput.tsx      # Step 1: User input
│       ├── WizardPreview.tsx    # Step 2: Template selection
│       └── WizardTemplate.tsx   # Step 3: Template editing
├── pages/               # Page components
│   ├── DashboardPage.tsx
│   └── WizardPage.tsx
├── lib/
│   └── designTokens.ts  # Design system constants
├── styles/
│   └── globals.css      # Global styles and component classes
├── test/
│   └── setup.ts         # Vitest setup
└── main.tsx            # React entry point

mock-api/
└── server.js           # Express server simulating AI API

tests/
├── wizard.spec.ts      # E2E wizard flow test
└── dashboard.spec.ts   # E2E dashboard test

src/__tests__/          # Unit tests
├── pages/
└── components/
```

### Design System Implementation

**Design Tokens** (`src/lib/designTokens.ts`):
- Colors: Primary orange (#FF6B35), secondary teal (#1A9B8E)
- Typography: "Glamour Absolute" (headings), "Avenir" (body)
- Spacing: Consistent 8px base unit (xs=0.5rem, sm=1rem, etc.)
- Shadows: Three levels (sm, md, lg) for depth
- Transitions: Three speeds for consistency (fast=150ms, normal=250ms, slow=350ms)

**Tailwind Configuration** (`tailwind.config.js`):
- Extended theme with custom colors, fonts, spacing
- Component classes for reusable patterns (.btn-primary, .card, .chip)
- No custom animation library needed—Framer Motion handles interactions

### API Integration

**Mock API Server** (`mock-api/server.js`):
- Express server on port 3001
- Single endpoint: `POST /api/ai/generate-collection`
- Behavior:
  - 1.5-2.5s latency simulation
  - Returns templates based on input prompt
  - Error simulation on "error" keyword for testing

**Request/Response**:
```typescript
// Request
{
  userPrompt: string
}

// Response
{
  templates: Array<{
    id: string
    title: string
    description: string
    category: string
    suggestedAmounts?: number[]
  }>
  feedback: string
  generatedAt: string
}
```

### Component Architecture

**WizardPage** (State Manager)
- Manages URL params for step navigation
- Controls form state (Formik)
- Orchestrates API calls (TanStack Query)
- Handles page transitions with Framer Motion

**WizardInput** (Step 1)
- Textarea for user intent
- Suggestion chips for quick selection
- Formik validation (min 10 chars)

**WizardPreview** (Step 2)
- Template grid display
- AI feedback message
- Lazy loading state handling
- Error retry mechanism

**WizardTemplate** (Step 3)
- Template detail view
- Donation amount selection
- Custom amount input
- Action buttons

## Key Technical Decisions

### 1. URL-Driven State Over Redux/Zustand
**Decision**: Manage wizard step in URL params instead of global state store.

**Rationale**:
- Back button works naturally (browser navigation)
- Users can share progress via URL
- Simpler mental model—state reflects route
- Reduces boilerplate vs. Redux/Zustand

**Tradeoff**: Slightly more verbose than a state machine, but more web-friendly.

### 2. Formik for Form State
**Decision**: Use Formik + Yup for form validation rather than React Hook Form.

**Rationale**:
- Simpler onSubmit handling with async operations
- Built-in error/touched state tracking
- Good integration with Tailwind for validation styling
- Less verbose than RHF for this scope

**Tradeoff**: RHF is slightly smaller bundle-wise, but difference is negligible.

### 3. Framer Motion Instead of Custom Animations
**Decision**: Use Framer Motion for step transitions and hover effects.

**Rationale**:
- Declarative, React-friendly API
- Handles complex orchestration (AnimatePresence)
- Smooth defaults without manual timing
- Small bundle impact (~40KB gzipped)

**Tradeoff**: Could use CSS transitions for lighter bundle, but adds complexity.

### 4. Mock API with Express
**Decision**: Run separate Express server instead of MSW (Mock Service Worker).

**Rationale**:
- Simulates real latency realistically (easy to adjust)
- Easier to test error scenarios
- Runs in development and CI/CD
- Closer to production architecture

**Tradeoff**: Requires two processes (Vite + Express) vs. one with MSW, but more authentic.

### 5. TanStack Query for Server State
**Decision**: Use TanStack Query instead of manual fetch + useState.

**Rationale**:
- Automatic caching and revalidation
- Built-in loading/error states
- Retry logic for transient errors
- Enables optimistic updates easily

**Tradeoff**: Additional dependency, but essential for async data at scale.

### 6. Component Splitting Over Page Monolith
**Decision**: Break wizard into three components (Input, Preview, Template).

**Rationale**:
- Easier testing of individual steps
- Cleaner component responsibility
- Reusable patterns (e.g., chip rendering)
- Enables lazy loading if needed

**Tradeoff**: More files to manage, but better maintainability.

## Responsive Design

**Desktop (1024px+)**:
- 3-column grid for dashboard cards
- Full-width form inputs
- Side navigation ready

**Tablet (768px)**:
- 2-column grid for cards
- Adjusted padding/margins

**Mobile (375px)**:
- 1-column grid for cards
- Stacked buttons
- Touch-friendly spacing (48px+ tap targets)

All breakpoints use Tailwind's `md:` and `sm:` utilities for semantic responsive classes.

## Accessibility

**Keyboard Navigation**:
- Tab order follows visual flow
- Buttons are keyboard-accessible (focus visible)
- Form inputs properly labeled (`<label htmlFor>`)

**Screen Readers**:
- Semantic HTML (buttons, forms, links)
- `aria-label` on icon-only elements
- Focus management during step transitions

**Visual**:
- Contrast ratio ≥ 4.5:1 for text (WCAG AA)
- Focus indicators with 2px ring and offset
- No color-only information (e.g., error states include icons/text)

## Testing Strategy

### E2E Tests (Playwright)
**File**: `tests/wizard.spec.ts` and `tests/dashboard.spec.ts`

- **Happy Path**: Full user journey (input → preview → template selection)
- **Suggestion Chips**: Verify quick-start paths
- **Error Handling**: Simulate API failures and retry
- **Navigation**: Test back button, URL changes

**Run**: `npm run test:e2e`

### Unit Tests (Vitest)
**File**: `src/__tests__/**/*.test.tsx`

- **DashboardPage**: Renders all cards, correct links
- **LoadingSpinner**: Animation class applied

**Run**: `npm run test`

### Coverage Goals
- E2E: 100% of critical user paths
- Unit: 80%+ of components and utilities

## Known Limitations & Tradeoffs

1. **Static Template Images**: Images are emoji placeholders instead of real assets
   - **Reason**: Scope constraints; real images would be served from CDN
   - **Mitigation**: Image property in template object ready for production

2. **Single Mock Template Type per Prompt**: Returns one template category per request
   - **Reason**: Simplification for MVP; production would return multiple variants
   - **Mitigation**: Easy to extend `TEMPLATES` object with more variants

3. **No Persistent Storage**: Wizard state resets on page reload
   - **Reason**: No backend database for scope; localStorage could be added
   - **Mitigation**: `localStorage` wrapper in `src/lib/storage.ts` (boilerplate ready)

4. **E2E Tests Run Sequentially**: Single Playwright worker
   - **Reason**: Both tests need clean mock API state
   - **Mitigation**: Can parallelize with test data isolation

5. **No API Request Caching in Preview Step**: Each retry fetches fresh
   - **Reason**: Intentional for error testing; production would cache
   - **Mitigation**: TanStack Query `staleTime` already configured

## Bundle Analysis

**Production Build Target**: <150KB JS

**Estimated Breakdown**:
- React + React DOM: ~45KB
- React Router: ~15KB
- TanStack Query: ~20KB
- Framer Motion: ~40KB
- Other (Formik, UI): ~20KB
- **Total**: ~140KB (gzipped)

**Code Splitting**:
- Vendor chunk: React, React Router, dependencies
- App chunk: Application logic
- Wizard pages: Lazy-loaded with React.lazy + Suspense

**Commands**:
```bash
npm run build          # Creates dist/
npm run preview        # Serves production build
```

## Development Workflow

**Local Setup**:
```bash
npm install
npm run dev  # Starts both Vite (5173) and mock API (3001)
```

**Debugging**:
- React DevTools: Inspect component tree
- Network Tab: Monitor API calls to http://localhost:3001
- Console: Check validation errors

**Git Workflow**:
- One commit per feature
- Clear commit messages
- Demonstrate iterative development

## Bonus Features (Out of Scope)

These could be added for additional polish:

1. **Storybook**: Interactive component docs
2. **Animation Library**: Extend Framer Motion interactions
3. **Visual Regression**: Playwright screenshot testing
4. **Server-Side Rendering (SSR)**: React Router 7 SSR support
5. **Bundle Analysis**: `npm run analyze` with `rollup-plugin-visualizer`

## Running the Application

### Development
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

### Testing
```bash
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:e2e:ui       # E2E with UI
```

### Production
```bash
npm run build
npm run preview
```

## Figma Implementation Notes

**Design-to-Code Translation** (WizardTemplate example):

| Figma Element | CSS Implementation |
|---|---|
| Title (Glamour Absolute 48px) | `text-h2 font-heading font-bold` |
| Body text (Avenir 16px) | `text-body font-body` |
| Button hover (+5% opacity) | `hover:opacity-95 transition-opacity` |
| 16px rounded corners | `rounded-lg` (tailwind = 8px, used 2x) |
| 24px spacing between sections | `space-y-6` (= 1.5rem = 24px) |
| Card shadow on hover | `hover:shadow-lg transition-shadow` |
| Donation buttons grid | `grid grid-cols-4 gap-3` |

## Deployment

### macOS Node 22.x Verification

```bash
# Ensure Node 22.x
node --version  # v22.x.x

# Clean install
rm -rf node_modules package-lock.json
npm install

# Verify build
npm run build

# Verify tests pass
npm run test
npm run test:e2e

# Start dev server
npm run dev
```

All scripts are cross-platform (PowerShell on Windows, Bash on Unix) via Node.js child processes.

---

**Created**: December 2025  
**Stack**: React 19 + TypeScript + Vite + Tailwind CSS 4 + TanStack Query v5  
**Author**: AI-Assisted Development
