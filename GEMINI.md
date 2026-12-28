---
description: GitHub and Vercel deployment workflow for Mohith Gullapalli's portfolio workspace
---

# Portfolio Workspace Rules

- **Repository:** `https://github.com/Gullapallimohith/Portfolio`
- **Branch:** `main`
- **Live site:** `https://portfolio-ecru-iota-91.vercel.app/`

## Required Workflow After Every Change

After making any change in this workspace:

1. Run `npm run build` (and `npm run lint`) and fix all errors before committing.
2. Inspect staged files and diffs (`git status`, `git diff --cached`) to confirm no passwords, API keys, tokens, secrets, or `.env` files are included.
3. Commit with a clear, descriptive commit message and push to `origin main` (`git push origin main`) so Vercel deploys automatically.
4. Report what files/behavior changed and explicitly confirm whether the push to `origin main` succeeded.

## Safety Rules

- **Never force push** (`git push --force` or `-f` is strictly prohibited).
- Never overwrite or delete remote history.
- If a merge conflict or Git authentication/login error occurs, stop immediately and ask the user.
