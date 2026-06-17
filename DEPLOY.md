# Deploy SellLocal → GitHub + Netlify

The repo is initialized and committed on branch `main`. Run these from the project
root in your own terminal (you're authenticated there; the prep sandbox is not).

## 0. Clear stale lock files (one-time)

The repo was prepared in a sandbox that couldn't delete git lock files. Remove them first:

```bash
rm -f .git/index.lock .git/HEAD.lock .git/packed-refs.lock .git/refs/heads/master.lock
git branch -d master   # optional: drop the leftover master branch (you're on main)
git status             # should say: clean, on branch main
```

## 1. Push to GitHub

With the GitHub CLI:

```bash
gh repo create hulib-bazaar --private --source=. --remote=origin --push
```

Or manually — create an empty repo on github.com first, then:

```bash
git remote add origin git@github.com:<you>/hulib-bazaar.git
git push -u origin main
```

## 2. Connect Netlify

1. Netlify → **Add new site → Import an existing project** → pick the GitHub repo.
2. Build settings are read from `netlify.toml` (no manual entry needed):
   - Build command: `npm run build`
   - Publish directory: `apps/web/.next`
   - `@netlify/plugin-nextjs` handles SSR/routing/images.
   - Node 22.
3. Deploy. Add any env vars under **Site settings → Environment variables** if you
   add them later (none required for the current scaffold).
```
