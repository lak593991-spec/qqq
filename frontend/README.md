# AI Playground Frontend

React + Vite + TypeScript frontend for the AI Playground application.

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Environment Setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### Development

Start the development server with hot-reload:

```bash
pnpm dev
```

The frontend will run at `http://localhost:5173` and proxy API requests to the backend at `http://localhost:5000`.

### Build

Compile and bundle for production:

```bash
pnpm build
```

### Preview

Preview the production build locally:

```bash
pnpm start
```

## Configuration

Environment variables (prefixed with `VITE_`):

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)
- `FRONTEND_PORT` - Development server port (default: 5173)
- `FRONTEND_HOST` - Development server host (default: localhost)

## Development

### Linting

```bash
pnpm lint
```

### Format Code

```bash
pnpm format
```

### Type Checking

```bash
pnpm type-check
```

## Project Structure

```
src/
├── main.tsx          # Entry point
├── App.tsx           # Root component
├── App.css           # App styles
└── index.css         # Global styles
```

## Features

- React 18 with TypeScript
- Vite for fast development and optimized builds
- API proxy to backend
- Responsive design
- Dark and light mode support

## Build Output

The production build is generated in the `dist/` directory and can be served by any static hosting service.
