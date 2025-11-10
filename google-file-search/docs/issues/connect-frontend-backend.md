# Issue: Connect Angular Chat Client to NestJS Chat API (Google Generative AI File Search Ready)

## Summary
Wire the Angular chatbot UI (`client/`) to the NestJS backend and align the contract with the AI SDK integration for Google Generative AI File Search (see [docs](https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#file-search)). The backend should expose endpoints that make it trivial to swap the current dummy responder with `ai`'s Google provider configured for File Search.

## Why
- Front-end and backend must share a stable transport layer before we plug in Gemini File Search.
- Defining the File Search knobs (`dataset`, `maxChunks`, `citations`) up front avoids breaking changes later.
- Dummy logic keeps the issue self-contained while still following the provider’s best practices.

## Architecture Overview
```
Angular ChatService --> POST /api/chat/messages --> Nest ChatController --> ChatService (ai-sdk)
                                                                   \
                                                                    -> Google Generative AI (future) with fileSearch tool
```

## Scope
1. **Backend (Nest)**
   - Implement `ChatController` under `/api/chat`.
   - Add DTOs mirroring AI SDK Google File Search inputs (prompt metadata, optional dataset overrides).
   - Provide a dummy responder that fabricates sources so the UI already knows how to render citations.
   - Prepare `ChatService` with scaffolding for:
     ```ts
     import { generateText } from 'ai';
     import { google } from '@ai-sdk/google';

     const model = google('models/gemini-1.5-pro');
     await generateText({
       model,
       prompt: userPrompt,
       tools: {
         fileSearch: google.fileSearch({
           dataStore: process.env.GOOGLE_FILE_SEARCH_DATA_STORE,
           dataset: body.fileSearch?.dataset ?? process.env.GOOGLE_FILE_SEARCH_DATASET,
           maxChunks: body.fileSearch?.maxChunks ?? 8,
           citations: true
         })
       }
     });
     ```
   - Enable CORS for `http://localhost:4200` or provide an Angular proxy.
2. **Frontend (Angular)**
   - Replace the local mock in `ChatService` with an HTTP call to `/api/chat/messages`.
   - Surface returned sources/citations under each assistant reply when present.
   - Add a simple health check ping (`GET /api/chat/health`) to show connectivity status.
3. **Dev Experience**
   - Document ENV variables (`GOOGLE_API_KEY`, `GOOGLE_FILE_SEARCH_DATA_STORE`, `GOOGLE_FILE_SEARCH_DATASET`).
   - Add sample `.env.sample` entries for backend.

## REST Contract (File Search Ready)

### `POST /api/chat/messages`
Send a prompt and receive an assistant reply plus optional File Search citations.

**Request body**
```json
{
  "sessionId": "uuid-or-null",
  "message": {
    "id": "client-generated uuid",
    "role": "user",
    "content": "How do I reset my password?"
  },
  "context": {
    "source": "web-client",
    "metadata": {
      "lang": "en",
      "tenantId": "acme"
    }
  },
  "fileSearch": {
    "dataset": "helpkit-handbook",   // optional override of default dataset/dataStore
    "maxChunks": 8,
    "citations": true
  }
}
```

**Response (200)**
```json
{
  "reply": {
    "id": "server-generated uuid",
    "role": "bot",
    "content": "Here is how to reset your password...",
    "createdAt": "2025-01-06T12:00:00.000Z",
    "meta": {
      "latencyMs": 145,
      "model": "gemini-1.5-pro",
      "fileSearch": {
        "dataset": "helpkit-handbook",
        "maxChunks": 8
      }
    }
  },
  "sources": [
    {
      "id": "doc-123",
      "title": "Password Reset Guide",
      "uri": "helpkit://articles/password-reset",
      "snippet": "Navigate to Settings ▸ Security ▸ Reset Password…",
      "score": 0.82
    }
  ]
}
```

**Error (4xx/5xx)**
```json
{
  "error": "BadRequest",
  "message": "Message content is required"
}
```

> ✅ Dummy implementation: return a canned assistant reply plus a fake `sources` array so the UI can already render citations. Later swap in the real `generateText` call with `google.fileSearch()`.

### `GET /api/chat/health`
Connectivity check used by the Angular client.

**Response**
```json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2025-01-06T12:00:00.000Z",
  "fileSearch": {
    "datasetConfigured": true
  }
}
```

## Front-End Changes
- Angular `ChatService` posts to `/api/chat/messages` and maps `reply` + `sources` to UI.
- Display `sources` under each assistant response when provided (title + link + snippet).
- Show a toast/banner if `GET /api/chat/health` fails so devs know the backend or File Search config is missing.
- Keep optimistic user messages but only append assistant message once the HTTP call resolves.

## Backend Changes
- DTOs: `ChatMessageDto`, `ChatRequestDto`, `ChatFileSearchOptionsDto`, `ChatResponseDto`.
- Service: `ChatService.generateReply()` returning `{ reply, sources }`.
- Controller: `POST /api/chat/messages`, `GET /api/chat/health`.
- Config: load Google credentials + dataset IDs via `ConfigModule`.
- Testing: unit test verifying dummy responder returns citations skeleton.

## Acceptance Criteria
- [ ] Angular client successfully exchanges messages with `/api/chat/messages`.
- [ ] Backend responds with mock `sources` today and clearly documents how to wire Google File Search tomorrow.
- [ ] Health endpoint exposes whether File Search env vars are set.
- [ ] README (or dedicated doc) updated with run instructions, ENV requirements, and the AI SDK integration plan.
