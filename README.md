# Docker setup

Requires Docker with Linux containers. Both images use Node.js 22 and pnpm 10.11.0.

## Development container

In VS Code, install the Dev Containers extension and select **Dev Containers: Reopen in Container**. After setup, run `pnpm dev --hostname 0.0.0.0` in the container terminal. Port 3000 is forwarded automatically. Source files are mounted from your checkout, and dependencies and Next.js cache live in separate Docker volumes.

## Development with Docker

```sh
docker build -f Dockerfile.dev -t aql-dev .
docker run --rm -it -p 3000:3000 --mount "type=bind,source=.,target=/app" --mount type=volume,target=/app/node_modules --mount type=volume,target=/app/.next aql-dev
```

Run these commands from the project root. Open http://localhost:3000. Source changes reload automatically; rebuild the image after changing dependencies. For file watching issues on Windows or Docker Desktop, add `--webpack` to the development command and set `WATCHPACK_POLLING=true`.

## Deployment

```sh
docker build -t aql-web .
docker run --rm -p 3000:3000 --name aql-web aql-web
```

The production image uses a multi-stage build and runs the Next.js standalone server as a non-root user. It includes only the server runtime, public assets, and compiled static assets.

Environment files are excluded from the build context. Pass server-side runtime variables using `docker run --env-file .env.production ...`. Next.js embeds `NEXT_PUBLIC_*` variables during compilation; if you introduce these variables, declare and supply their build arguments in the builder stage before `pnpm build`.
