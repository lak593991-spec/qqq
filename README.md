# AI Playground

A monorepo project for experimenting with Gemini API capabilities using a modern web stack.

## Project Structure

- **frontend/**: React + Vite + TypeScript SPA for user interface
- **backend/**: Node/Express + TypeScript API server

## Tech Stack

- **Package Manager**: pnpm
- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **Backend**: Express, TypeScript, Node.js
- **Code Quality**: ESLint, Prettier, TypeScript
- **Environment**: pnpm workspaces

## Getting Started

### Prerequisites

- Node.js 18+ (with pnpm)
- pnpm 8.0.0+

### Installation

```bash
# Install dependencies for all workspaces
pnpm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your Gemini API key and other settings:

```
GEMINI_API_KEY=your_actual_api_key
GEMINI_MODEL=gemini-pro
BACKEND_PORT=5000
FRONTEND_PORT=5173
GEMINI_TEMPERATURE=0.7
GEMINI_MAX_OUTPUT_TOKENS=2048
GEMINI_TIMEOUT_MS=30000
```

### Development

Start both frontend and backend in development mode with hot-reload:

```bash
pnpm dev
```

This launches:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Backend API: http://localhost:5000/api

### Build

Build both workspaces:

```bash
pnpm build
```

### Linting & Formatting

Lint all workspaces:

```bash
pnpm lint
```

Format code:

```bash
pnpm format
```

Type check:

```bash
pnpm type-check
```

## Project Goals

- Provide a hands-on platform for experimenting with Gemini API
- Demonstrate modern full-stack TypeScript development practices
- Enable rapid prototyping of AI-powered features
- Maintain clean, maintainable code structure

## Contributing

- Follow the existing code style (configured via ESLint and Prettier)
- Ensure all tests pass before submitting changes
- Keep TypeScript strict mode enabled
- Document API endpoints and complex logic

## License

MIT
