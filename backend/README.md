# AI Playground Backend

Node.js/Express API server for the AI Playground application.

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Environment Setup

Copy `.env.example` to `.env` and add your configuration:

```bash
cp .env.example .env
```

### Development

Start the development server with hot-reload:

```bash
pnpm dev
```

The server will run at `http://localhost:5000` (or configured port).

### Build

Compile TypeScript to JavaScript:

```bash
pnpm build
```

### Production

```bash
pnpm build
pnpm start
```

## API Endpoints

### Health Check

```
GET /api/health
```

Returns server health status.

### Gemini API

```
POST /api/gemini/generate
Content-Type: application/json

{
  "prompt": "Your prompt here"
}
```

Generates a response using Gemini API.

```
GET /api/gemini/info
```

Returns current Gemini model configuration.

## Configuration

All configuration is managed via environment variables:

- `BACKEND_PORT` - Server port (default: 5000)
- `BACKEND_HOST` - Server host (default: localhost)
- `GEMINI_API_KEY` - Gemini API key
- `GEMINI_MODEL` - Model to use (default: gemini-pro)
- `GEMINI_TEMPERATURE` - Model temperature (default: 0.7)
- `GEMINI_MAX_OUTPUT_TOKENS` - Max response tokens (default: 2048)
- `GEMINI_TIMEOUT_MS` - Request timeout (default: 30000)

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
