# AGENTS.md: repository rules (Método v7.0 template)

## Repo
- Project: PS (Planet STEAM) · Type: planetsteam
- Remote: `PlanetSTEAM/steam-flashcards` (public for now, for GitHub Pages; Luis plans to make it private later)
- Production branch: `main` · Work base: `main`
- Live state: `docs/00-ESTADO.md` (read it and check it against GitHub before acting)

## At the start (always)
1. `git fetch --all --prune` and `git status --short`. Preserve other people's changes.
2. Read `docs/00-ESTADO.md` and the task card (`projects/steam-flashcards.md` in `PlanetSTEAM/lc-labs-shared-memory`).
3. Work on your own branch. One builder per branch.

## Traffic light
- 🟢 Read, branch, edit on your branch, tests, typecheck, local commits, docs.
- 🟡 Push to your PR branch, draft PRs, free dev dependencies.
- 🔴 Merge to `main`, GitHub Pages / store publishing, visibility changes, secrets,
  paid services (EAS paid builds, Apple/Google accounts), deleting or force-pushing.

## Product rules
- No backend, login or payments in this app without a spec (that makes it N3).
- New features start behind a flag set to `false`.
- Card content must be accurate; no invented prices, figures or testimonials.
- This repo is public: never commit secrets or personal data.

## Identity and Git
- Author/committer: Planet STEAM `<planetsteamweb@gmail.com>`.
- Never `Co-Authored-By` trailers. Commit messages in English, present tense, small commits.

## Repo-specific
- Commands: `npm ci` · `npm test` · `npm run typecheck` · `npx expo start`
- Must not break: the study flow (open deck → flip card → mark → progress persists).
  Covered by `__tests__/review.test.ts`.
- Expo changes every SDK: check the current Expo docs before using an Expo/EAS API.
