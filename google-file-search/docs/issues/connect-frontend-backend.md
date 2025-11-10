# Issue: Connect Angular Chat Client to NestJS Chat API

## Summary
Wire the Angular chatbot UI (`client/`) to the NestJS backend so that prompts are handled over HTTP rather than by the current mock `ChatService`. Implement a simple in-memory/dummy responder on the backend to unblock front-end testing.

## Why
- Front-end should exercise the real request/response flow.
- Establishes the contract for future LLM integration.
- Provides a clear seam for replacing the dummy logic with live AI calls later.

## Scope
1. **Backend**
   - Add a `ChatController` route group under `/api/chat`.
   - Keep state stateless (each request independent) for now.
   - Provide dummy reply logic: echo the prompt with timestamp or canned help text.
2. **Frontend**
   - Replace `ChatService` mock with an HTTP call to the backend.
   - Display streaming indicators based on request lifecycle (pending/complete).
3. **Dev Experience**
   - Document environment variables/URLs.
   - Ensure CORS/local proxy story works (`http://localhost:3000` Nest, `http://localhost:4200` Angular).

## REST Contract

### `POST /api/chat/messages`
Send a single user prompt and receive the assistant reply.

**Request body**
```json
{
  "sessionId": "string | null",     // optional future use
  "message": {
    "id": "client-generated uuid",
    "role": "user",
    "content": "User prompt"
  },
  "context": {
    "source": "web-client",
    "metadata": { "lang": "en" }    // optional bag for future filters
  }
}
```

**Response (200)**
```json
{
  "reply": {
    "id": "server uuid",
    "role": "bot",
    "content": "Assistant response",
    "createdAt": "2025-01-06T12:00:00.000Z",
    "meta": {
      "latencyMs": 123,
      "source": "mock"
    }
  }
}
```

**Error (4xx/5xx)**
```json
{
  "error": "BadRequest",
  "message": "Message content is required"
}
```

> ✅ Dummy implementation can simply echo the prompt: `"Here is what you asked: <content>"`.

### `GET /api/chat/health`
Quick check for the UI to verify connectivity.

**Response**
```json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2025-01-06T12:00:00.000Z"
}
```

## Front-End Changes
- Update `ChatService` to call `POST /api/chat/messages`.
- Use environment file (`src/environments/environment.ts`) for base URL (`/api` when served via proxy, `http://localhost:3000` otherwise).
- Map response payload to existing `ChatMessage` interface.
- Keep the optimistic append of the user message, but await server reply for assistant messages.

## Backend Changes
- DTO validation for request body.
- `ChatService` (Nest) returns dummy response object.
- Enable CORS for `http://localhost:4200`.
- Optional: add `app.useGlobalPipes(new ValidationPipe())` if not already configured.

## Acceptance Criteria
- [ ] Angular app sends POST requests when user submits prompt.
- [ ] Nest backend returns dummy assistant reply matching the contract.
- [ ] UI displays backend replies and handles failure states (toast/log + resets typing indicator).
- [ ] README (or docs) updated with local run instructions for both servers and note about the new endpoints.
