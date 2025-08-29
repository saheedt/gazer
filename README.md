# Gazer

**Watching the stars!**

Gazer is a web application that helps developers discover trending GitHub repositories and build their personal collection of starred projects. It simplifies the exploration of the open source ecosystem and the track keeping of interesting repositories.

## ✨ Features

- **🔥 Trending Repositories**: Browse the most popular repositories from GitHub
- **🔍 Language Filtering**: Filter repositories by programming language (JavaScript, TypeScript, Python, and more)
- **⭐ Personal Collection**: Star repositories to build your personal collection
- **📱 Responsive Design**: Seamless experience across desktop, tablet, and mobile devices
- **🌙 Theme Support**: Light, dark, and system theme preferences with cookie persistence
- **♿ Accessibility First**: Keyboard navigation and screen reader support
- **📄 Pagination**: Navigate through large result sets efficiently
- **💾 Offline Storage**: Your starred repositories are saved locally and sync across browser tabs

## 🛠️ Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: SCSS with CSS custom properties (variable)
- **State Management**: React Query (@tanstack/react-query) for server state
- **Local Storage**: Custom utilities for client-side persistence
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Number Formatting**: numeral.js
- **Testing**: Vitest + Testing library (unit/integration),  Cypress (E2E)
- **Schema Validation**: Zod
- **Code Quality**: ESLint, TypeScript strict mode

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm

### Installation

1. Clone the repository:
```bash
git clone git@github.com:saheedt/gazer.git
cd gazer
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional):
```bash
cp .env.sample .env
```

4. Update environment variables if needed:
```env
NEXT_PUBLIC_GITHUB_API_URL=https://api.github.com
NODE_ENV=development|production
```

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Production Mode

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## 🧪 Testing

### Unit and Integration Tests
```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui
```

### End-to-End Tests
```bash
# Open Cypress test runner
npm run cypress:open

# Run E2E tests headlessly
npm run cypress:run

# Run E2E tests with dev server
npm run e2e
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── not-found.tsx      # 404 error page
├── components/            # Reusable UI components
│   ├── common/            # Shared components
│   │   ├── ErrorBoundary/ # Error handling components
│   │   ├── LoadingSkeleton/ # Loading state components
│   │   ├── PaginationControls/ # Pagination UI
│   │   └── TabView/       # Tab navigation components
│   ├── domain/            # Business logic components
│   │   └── RepositoryCard/ # Repository display cards
│   ├── features/          # Feature-specific components
│   │   ├── starred/       # Starred repositories feature
│   │   └── trending/      # Trending repositories feature
│   ├── layout/            # Layout components
│   │   ├── Header/        # Application header
│   │   ├── Footer/        # Application footer
│   │   └── MainLayout/    # Main page layout
│   └── ui/                # Basic UI components
│       ├── Badge/         # Status badges
│       ├── Button/        # Button components
│       ├── Card/          # Card containers
│       ├── Dropdown/      # Select dropdowns
│       └── ThemeToggle/   # Theme switching component
├── views/                 # Page-level view components
│   └── RepositoryDiscovery/ # Main application view
├── hooks/                 # Custom React hooks
│   ├── useRepositories.ts # Repository data fetching
│   └── useStarredRepositories.ts # Starred repos management
├── providers/             # React context providers
│   ├── AppProviders.tsx   # Root provider wrapper
│   ├── QueryProvider.tsx  # React Query setup
│   ├── ThemeProvider.tsx  # Theme management
│   └── StarredRepositoriesProvider.tsx # Starred repos state
├── services/              # External API services
│   └── github.ts          # GitHub API integration
├── utils/                 # Utility functions
│   ├── classNames.ts      # CSS class utilities
│   ├── date.ts            # Date formatting helpers
│   ├── delays.ts          # Timing utilities
│   ├── errorHandling.ts   # Error processing
│   ├── format.ts          # Number/text formatting
│   ├── id.ts              # ID generation
│   └── storage.ts         # Local storage helpers
├── schemas/               # Zod validation schemas
│   └── github.ts          # GitHub API response schemas
├── types/                 # TypeScript type definitions
│   └── index.ts           # Shared type exports
├── styles/                # Global styles and themes
│   ├── globals.scss       # Global CSS and variables
│   ├── _breakpoints.scss  # Responsive breakpoints
│   └── _language-colors.scss # Programming language colors
├── constants/             # Application constants
│   └── index.ts           # Configuration constants
├── __mocks__/             # Test mock data
│   └── data.ts            # Mock API responses
└── setupTests.ts          # Test environment setup
```

## 🌟 Key Features Explained

### Repository Discovery
- Browse trending repositories with real-time GitHub API data
- Filter by programming language with 15+ supported languages
- Pagination support for exploring large result sets

### Personal Collection
- Star/unstar repositories with instant feedback
- Local storage persistence with cross-tab synchronization
- Organized display with date grouping and sorting

### Accessibility
- Full keyboard navigation with arrow key support for tabs
- Screen reader compatible with proper ARIA labels
- High contrast themes and reduced motion support

### Performance
- Optimized API calls with React Query caching
- Skeleton loading states for better perceived performance
- Responsive images with Next.js optimization

### _NOTE_
_**The E2E tests are potentially flaky, and that is due to Github's api rate limiting. A mitigation attempt was made by waiting between api calls, but there aren't guarantees.**_