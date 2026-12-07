# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

LawnConnect connects lawn-care crews ("providers") with residential and business customers. It is a classroom reference build: test files and comments refer to course modules and a "Build Guide", and the site copy must keep the note that it is a classroom project.

## Feature workflow

For a new feature or a change to an existing one:

1. **Explore.** Read the relevant code, tests and docs before changing anything. Don't write code yet.
2. **Plan.** Write a numbered plan: files to change, tests to add or update, and how to check each step. Wait for the user's approval.
3. **Code.** Work on a branch, never `main`. Follow the plan, and run `npm test`, `npm run typecheck` and both lints.
4. **Review.** Give the `plan-reviewer` subagent the approved plan and the diff (`git diff main...HEAD` plus any uncommitted changes), but not your own opinion of the work. Fix what it finds, or tell the user why you didn't.
5. **Commit.** Commit on the feature branch with a message that says why. Open a PR only when asked.

## Commands

Backend (repo root):

- `npm run dev`: Express API on port 3000 with `tsx watch`, loading `.env`
- `npm test`: Vitest, run once. One file: `npx vitest run tests/providers.test.ts`. One test: add `-t "creates a provider"`
- `npm run typecheck`: `tsc --noEmit` (backend only, `src/**`)
- `npm run build`: compiles `src` to `dist`, then installs and builds `frontend/` into `frontend/dist`
- `npm start`: runs `dist/index.js`, which also serves `frontend/dist`
- Lint: no root script. Use `npx eslint .`. Prettier: double quotes, semicolons, 2 spaces.

Frontend (`frontend/`, a separate npm package):

- `npm run dev --prefix frontend`: Vite on 5173. It proxies `/providers`, `/api`, `/users` and `/health` to the Express server, so run both.
- `npm run build --prefix frontend` (`tsc -b && vite build`), `npm run lint --prefix frontend`
- There are no frontend tests.

Required `.env` values: `MONGO_URI`, `DB_NAME`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `CLIENT_ORIGIN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. `db.ts` and `auth.ts` throw at import time when one is missing. Logging uses `debug` under the `lawnconnect:*` namespace (set `DEBUG`).

## Architecture

**One server, two apps.** `src/app.ts` builds the Express app (no `listen`, so supertest can import it). `src/index.ts` connects to MongoDB and listens. In production Express serves the built SPA from `frontend/dist` and falls back to `index.html` for any unknown GET. Middleware order in `app.ts` matters: the better-auth handler at `/api/auth/*splat` is mounted **before** `express.json()`.

**Backend request flow** for `/providers`: `requireAuth` (better-auth session → `req.user` = `{ userId, fullName }`, `req.role`) → `requirePermission(resource, action)` → for edits, `loadProvider` (→ `req.provider`) + `requireProviderRule(canEditProvider, msg)` → `validateBody`/`validateQuery` (Zod; replaces `req.body`/`req.query` with the parsed data and answers `400 { error: "ValidationFailed", details }`) → controller → `src/domain/providers.ts` (the only module that touches MongoDB). `types/Provider.ts` maps Mongo documents (`_id`) to API objects (`id`) with `toProvider`. Every provider route requires sign-in, including GET.

**Authorization has two layers.**
1. Role permissions: the better-auth admin plugin with the access-control statement in `src/permissions.ts` (`customer` has none, `provider` has create/update, `admin` has delete plus `user:set-role`). `requirePermission` asks `auth.api.userHasPermission`.
2. Ownership rules: plain functions in `src/providerRules.ts`. Only the creator (`createdBy.userId`) may edit a listing. Seeded listings have no `createdBy`, so nobody can edit them.

**Roles at sign-up.** `src/accountTypes.ts` lists the self-serve roles (`customer`, `provider`, never `admin`). The email sign-up form sends `accountType` (not `role`, because better-auth rejects a `role` it did not set), and the `databaseHooks.user.create.before` hook in `auth.ts` applies it. Google sign-ups get no role, and then pick one once through `POST /users/me/role` (the `/welcome` page). Admins change roles through `PATCH /users/:id/role` but can't change their own.

**Tests** (`tests/`) use supertest against `app`. `tests/setup.ts` globally mocks `src/auth.js`: every request is signed in as "Pat Provider" and every permission check passes. Test files mock `src/domain/providers.js`, so no database is needed. `vi.resetAllMocks()` in `beforeEach` wipes the setup mocks, which is why the tests restore them after the reset. `tests/google.test.ts` calls `vi.unmock("../src/auth.js")` and runs the real `auth.ts` with fake env values and a fake Google. Tests check the API's error message strings, so don't reword them.

**Frontend** (`frontend/src`): React 19, react-router, Tailwind v4, shadcn components (`base-nova` style on `@base-ui/react`, in `components/ui/`). Some sections come from shadcnblocks (`hero115.tsx`, `feature43.tsx`, `cta10.tsx`). `@/` points to `frontend/src`. `api.ts` wraps fetch, validates every response with Zod schemas from `types.ts`, and throws `ApiError`. `lib/friendlyError.ts` turns API errors into plain words for users. Auth uses the better-auth client (`lib/authClient.ts`, `auth/AuthContext.tsx`, `auth/RequireAuth.tsx`). Where each role goes after sign-in is in `lib/destinations.ts` (`homeFor`). `App.tsx` imports `roles` from `../../src/permissions` so the UI can check permissions with `authClient.admin.checkRolePermission`. Keep `permissions.ts` importable by the browser.

## Content and assets

- All user-facing copy follows `docs/voice-and-tone.md`. Read it before writing UI text. The main rules: customers see "crew", never "provider"; buttons are a verb plus an object; never promise prices, booking, ratings or reviews; one filled (primary) button per page; every page sets `<PageMeta>`. Shared FAQ copy lives in `frontend/src/content/faq.ts`.
- Adding or replacing a photo, icon set or font means adding a row to `CREDITS.md` in the same commit. Photos are 3:2 crops saved as AVIF and WebP at 480, 960 and 1440 px wide. Their alt text goes in `frontend/src/lib/photos.ts`.
- `.claude/design-mockups/` holds HTML design explorations for the redesign. They are not shipped.
