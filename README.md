# Spanish Flashcards App

A front-end-only flashcards web application to help users learn Spanish vocabulary. Built using Vite, React, and TypeScript.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Running Tests

Run end-to-end tests with Playwright:

```bash
# Run all tests
npm run test:e2e

# Run tests in UI mode (interactive)
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed

# Run tests in debug mode
npm run test:e2e:debug
```

See `e2e/README.md` for more details about testing.

## Project Structure

```
src/
├── components/     # Reusable React components
├── data/          # Static flashcard data
├── pages/         # Page components (Home, Category Selection, etc.)
├── App.tsx        # Main app component with routing
├── main.tsx       # Application entry point
└── index.css     # Global styles
```

## Features

- **Study Mode**: Flip through flashcards to learn Spanish vocabulary
- **Quiz Mode**: Test your knowledge with multiple choice and fill-in-the-blank quizzes
- **Statistics**: Track your progress and accuracy
- **Categories**: Study by category (Animals, Food, Verbs)

## Development Status

- ✅ Phase 1: Project Setup and Static Pages (Complete)
- 🚧 Phase 2: Flashcard Study Mode (In Progress)
- ⏳ Phase 3: Redo Mode
- ⏳ Phase 4: Quiz Mode
- ⏳ Phase 5: Statistics Tracking

