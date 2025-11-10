## Angular Chat Client

A standalone Angular front-end lives in `client/` and ships with a mock chatbot UI you can extend later.

### Run the client

```bash
pnpm install          # from repo root to install all workspace deps
pnpm --filter client dev
```

Then visit `http://localhost:4200` for the chat UI. The `ChatService` now calls the Nest chat endpoint and renders any returned sources/citations.

## Chat API (NestJS)

The Nest app now exposes a Google File Search–ready surface under `/api/chat`.

### Environment variables

Copy `.env.sample` to `.env` and adjust as needed:

```
PORT=3000
CLIENT_ORIGIN=http://localhost:4200
GOOGLE_API_KEY=...
GOOGLE_MODEL=models/gemini-1.5-pro
GOOGLE_FILE_SEARCH_DATA_STORE=projects/.../dataStores/...
GOOGLE_FILE_SEARCH_DATASET=helpkit-handbook
```

### REST contract

`POST /api/chat/messages`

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
      "lang": "en"
    }
  },
  "fileSearch": {
    "dataset": "helpkit-handbook",
    "maxChunks": 8,
    "citations": true
  }
}
```

Response:

```json
{
  "reply": {
    "id": "server uuid",
    "role": "bot",
    "content": "Here is how to reset your password...",
    "createdAt": "2025-01-06T12:00:00.000Z",
    "meta": {
      "model": "models/gemini-1.5-pro",
      "latencyMs": 140,
      "fileSearch": {
        "dataset": "helpkit-handbook",
        "maxChunks": 8,
        "citations": true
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

`GET /api/chat/health`

```json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2025-01-06T12:00:00.000Z",
  "fileSearch": {
    "datasetConfigured": true,
    "dataStoreConfigured": false,
    "apiKeyConfigured": true
  }
}
```

The Angular client consumes these endpoints and renders any returned sources beneath assistant responses. Replace the current mock reply generator with the real `ai` SDK + Google Generative AI File Search when credentials are ready.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
