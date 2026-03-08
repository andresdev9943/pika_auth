# Pika Auth

A modern authentication system built with Next.js featuring multiple authentication methods including email, phone, and Google OAuth. The application supports internationalization (i18n) with English, Spanish, French, and Chinese languages, and includes both light and dark themes.

## How to Run Locally

### Prerequisites

- Node.js 20+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository and navigate to the project directory:

```bash
cd pika-auth
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run linting checks
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Tech Stack

### Core Framework

- **Next.js 16.1.6** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5.9.3** - Type-safe JavaScript

### State Management & Data Fetching

- **Zustand 5.0.11** - Lightweight state management
- **TanStack Query (React Query) 5.90.21** - Server state management and caching

### UI & Styling

- **Tailwind CSS 4.2.1** - Utility-first CSS framework
- **shadcn/ui** - Reusable component library (Radix UI primitives)
- **next-themes 0.4.6** - Dark/light theme support
- **Phosphor Icons 2.1.10** - Icon system
- **tw-animate-css** - CSS animations

### Form Handling & Validation

- **React Hook Form 7.51.0** - Form state management
- **Zod 3.22.4** - Schema validation
- **@hookform/resolvers 3.3.4** - Form validation integration

### Internationalization

- **next-intl 4.8.3** - Internationalization for Next.js
- Supported languages: English, Spanish, French, Chinese

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **lint-staged** - Pre-commit linting

### Additional Libraries

- **react-phone-number-input** - Phone number input with country selection
- **sonner** - Toast notifications
- **class-variance-authority** - CSS variant management

## Project Structure

```
pika-auth/
├── src/
│   ├── api/               # API layer with mock authentication
│   │   ├── auth.ts        # Authentication API functions
│   │   ├── constants.ts   # API constants and error definitions
│   │   ├── mockData.ts    # Mock user data
│   │   └── utils.ts       # API utility functions
│   ├── app/               # Next.js App Router pages
│   │   ├── [locale]/      # Internationalized routes
│   │   │   ├── login/     # Login page
│   │   │   └── app/       # Protected application page
│   │   └── globals.css    # Global styles
│   ├── components/        # React components
│   │   ├── auth/          # Authentication-related components
│   │   │   ├── EmailAuthForm.tsx
│   │   │   ├── PhoneAuthForm.tsx
│   │   │   ├── GoogleAuthButton.tsx
│   │   │   ├── CodeVerificationInput.tsx
│   │   │   └── LoginForm.tsx
│   │   ├── ui/            # Reusable UI components (shadcn)
│   │   ├── ThemeToggle.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useEmailAuth.ts
│   │   ├── usePhoneAuth.ts
│   │   └── useGoogleLogin.ts
│   ├── i18n/              # Internationalization configuration
│   │   ├── config.ts
│   │   └── request.ts
│   ├── lib/               # Utility libraries
│   │   ├── queryClient.ts
│   │   └── utils.ts
│   ├── providers/         # React context providers
│   │   ├── QueryProvider.tsx
│   │   └── ThemeProvider.tsx
│   ├── schemas/           # Zod validation schemas
│   │   └── auth.ts
│   ├── store/             # Zustand state management
│   │   └── authStore.ts
│   ├── types/             # TypeScript type definitions
│   │   └── auth.ts
│   ├── middleware.ts      # Next.js middleware for route protection
│   └── navigation.ts      # Internationalized navigation utilities
├── messages/              # i18n translation files
│   ├── en-US.json
│   ├── es-ES.json
│   ├── fr-FR.json
│   └── zh-CN.json
└── package.json
```

## Error Cases and How to Reproduce Them

The application includes a comprehensive mock API system that simulates various error scenarios for testing purposes. All error cases are defined in `src/api/constants.ts`.

### 1. Server Error (500)

**How to reproduce:**

- **Email:** Use `error@500.com` as the email address
- **Phone:** Use `+15555550500` as the phone number
- **Expected result:** Shows "Server error. Please try again later."

### 2. Rate Limiting (429)

**How to reproduce:**

- **Email:** Use `test@ratelimit.com` as the email address
- **Phone:** Use `+15555550429` as the phone number
- **Expected result:** Shows "Too many requests. Please try again later."

### 3. Account Locked (423)

**How to reproduce:**

- **Email:** Use `locked@example.com` as the email address
- **Phone:** Use `+15555550locked` as the phone number
- **Expected result:** Shows "Account is locked. Contact support."

### 4. Email Not Verified (403)

**How to reproduce:**

- **Email:** Use `test@unverified.com` as the email address
- **Expected result:** Shows "Email not verified. Check your inbox."

### 5. Invalid Verification Code (401)

**How to reproduce:**

- Use any valid email/phone to receive a verification code
- Enter `000000` as the verification code
- **Expected result:** Shows "Invalid verification code."

### 6. Expired Verification Code (410)

**How to reproduce:**

- **Email:** Use `expired@example.com` as the email address
- **Phone:** Use `+15555550expired` as the phone number
- Enter `111111` as the verification code (special expired code)
- **Expected result:** Shows "Verification code has expired. Request a new one."

### 7. Network Timeout

**How to reproduce:**

- **Email:** Use `timeout@example.com` as the email address
- **Phone:** Use `+15555550timeout` as the phone number
- **Expected result:** Request will timeout after 5 seconds

### 8. Invalid Format Errors

**How to reproduce:**

- **Invalid email:** Enter text without `@` symbol (e.g., `invalidemail`)
- **Invalid phone:** Enter phone without country code or insufficient digits
- **Invalid code:** Enter non-numeric characters or fewer/more than 6 digits
- **Expected result:** Form validation errors appear in real-time

### Valid Test Codes

For successful authentication, use any of these verification codes:

- `123456`
- `111111` (except with expired test cases)
- `999999`

### Pre-configured Test Users

The application includes mock users for testing:

- **Email:** `test@example.com` (User ID: `user_1`)
- **Phone:** `+15555551234` (User ID: `user_2`)

## Design Decisions

### 1. Mock API Architecture

- **Decision:** Implemented a comprehensive mock API layer instead of connecting to a real backend
- **Rationale:** Allows for complete frontend development and testing without backend dependencies. Simulates real-world scenarios including network latency (300-1200ms), various HTTP error codes, and edge cases
- **Implementation:** Located in `src/api/` with separate concerns for data, utilities, and constants

### 2. State Management Strategy

- **Decision:** Combined Zustand for client state with TanStack Query for server state
- **Rationale:**
  - Zustand provides simple, lightweight global state for authentication status and user data
  - TanStack Query handles async operations, caching, and automatic refetching
  - This separation of concerns keeps the codebase clean and maintainable

### 3. Form Validation Approach

- **Decision:** React Hook Form + Zod for form handling and validation
- **Rationale:**
  - Type-safe validation schemas with Zod
  - Excellent performance with minimal re-renders
  - Consistent validation across client and API layers
  - Easy integration with TypeScript

### 4. Component Architecture

- **Decision:** Modular component structure with clear separation of concerns
- **Rationale:**
  - Each auth method (Email, Phone, Google) has its own form component and hook
  - Reusable UI components based on shadcn/ui for consistency
  - Custom hooks encapsulate business logic and API calls
  - Easy to test, maintain, and extend

### 5. Internationalization Implementation

- **Decision:** next-intl for i18n with locale-based routing (`/en-US`, `/es-ES`, etc.)
- **Rationale:**
  - SEO-friendly with locale in URL
  - Static typing for translation keys
  - Automatic locale detection based on browser settings
  - Easy to add new languages by adding JSON files

### 6. Theme System

- **Decision:** next-themes with CSS custom properties
- **Rationale:**
  - Respects user's system preferences
  - Smooth theme transitions
  - No flash of incorrect theme on page load
  - Easy to customize with Tailwind CSS

### 7. Error Handling Strategy

- **Decision:** Centralized error definitions with specific HTTP status codes
- **Rationale:**
  - Consistent error messages across the application
  - Easy to test different error scenarios
  - Maps to real-world API responses
  - Provides clear feedback to users via toast notifications

### 8. Security Considerations

- **Decision:** Implemented route protection middleware and authentication checks
- **Rationale:**
  - Prevents unauthorized access to protected routes
  - Redirects unauthenticated users to login page
  - Token-based authentication (JWT mock tokens)
  - Secure state management with proper logout functionality

### 9. Accessibility

- **Decision:** ARIA labels, keyboard navigation, and semantic HTML throughout
- **Rationale:**
  - Ensures the application is usable by everyone
  - Follows WCAG guidelines
  - Proper focus management in forms
  - Screen reader friendly

### 10. Code Quality Tools

- **Decision:** ESLint, Prettier, Husky, and lint-staged for code quality
- **Rationale:**
  - Enforces consistent code style across the team
  - Catches potential bugs before runtime
  - Automatic formatting on commit
  - Improves maintainability and readability

## Future Improvements

The following enhancements would significantly improve the application's robustness, security, and maintainability:

### 1. Comprehensive Testing Suite

**Current State:** No automated testing infrastructure exists.

**Recommended Implementation:**

- **Unit Testing:** Set up Jest and React Testing Library for component, hook, and API testing
- **E2E Testing:** Implement Playwright for cross-browser testing of complete user flows
- **Test Coverage:** Aim for 80%+ coverage across authentication flows, error scenarios, form validation, and accessibility

**Key Benefits:**

- Automated regression detection before production deployments
- Living documentation of application features
- Faster development with confidence in changes
- Quality assurance for all 8 documented error cases

---

### 2. NextAuth.js Integration

**Current State:** Custom authentication with mock API and manual session management using Zustand.

**Recommended Migration:**

- Adopt **NextAuth.js v5** as the industry-standard authentication solution for Next.js
- Replace custom Zustand auth store with NextAuth's built-in session management
- Integrate database persistence using Prisma adapter (PostgreSQL, MongoDB, or MySQL)
- Configure OAuth providers (Google, GitHub, etc.) and email/phone OTP via Credentials provider
- Implement proper middleware for server-side route protection

**Key Benefits:**

- **Security:** CSRF protection, encrypted httpOnly cookies, automatic token rotation
- **Session Management:** Automatic refresh, expiration handling, multi-device tracking
- **Production Ready:** Battle-tested by thousands of applications with regular security updates
- **Developer Experience:** Simple API (`useSession()`, `signIn()`, `signOut()`), type-safe, extensive documentation
- **Scalability:** Database-backed sessions, serverless-ready, easy provider additions
