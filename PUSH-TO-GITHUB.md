# Working with GitHub — Ofure's Closet

Repo: **https://github.com/victorzahar/ofures-closet** (private)
Default branch: `main`
This folder on your machine: `C:\Users\user\Downloads\ofures-closet`

Everything here is already set up: git is installed, your identity is configured, the remote
is connected, and your GitHub credential is stored, so you will not be asked for a password
on this computer.

---

## The one rule

**`main` is the working site. Nothing is built directly on `main`.**

Every change goes: new branch → commit → push → pull request → merge.
That way, if a change breaks the site, `main` still works and you can throw the branch away.

---

## The everyday loop

```powershell
git checkout main
git pull                     # get the latest before you start
git checkout -b phase-2-images   # start a new branch
```

Do the work, then:

```powershell
git status                   # see what changed
git add .
git commit -m "feat(images): add four AI images"
git push -u origin phase-2-images
```

Then open the pull request:

1. Go to https://github.com/victorzahar/ofures-closet
2. A yellow bar appears: **Compare & pull request** — click it
3. Write one or two lines about what changed
4. Click **Create pull request**
5. Click **Merge pull request** → **Confirm merge**
6. Back on your computer:

```powershell
git checkout main
git pull
git branch -d phase-2-images
```

---

## Branch names

| Phase | Branch |
|---|---|
| 1 | `phase-1-ui` (v0 used `v0/...` names — both are fine) |
| 2 | `phase-2-images` |
| 3 | `phase-3-database` (dropped — no database in v1) |
| 4 | `phase-4-chatbot` |
| 5 | `phase-5-launch` |
| 6 | `extra-<name>` |

---

## How v0 fits in

v0 pushes to its own `v0/...` branch and opens the pull request for you. You only review it and
click merge. If v0 credits run out, connect a new v0 account to this same repo — the code lives
in GitHub, not in v0's chat history.

Save every v0 prompt in `docs/v0-prompts.md` as you go. Chat history does not move between
accounts; that file does.

---

## Commit messages

`type(area): what changed`

| Type | Use for |
|---|---|
| `feat` | a new section or feature |
| `fix` | a bug fix |
| `docs` | README, PRD, PHASES, PDFs |
| `chore` | config, dependencies, housekeeping |

Examples: `feat(ui): add size guide section`, `docs: tick phase 1`, `fix(hero): stop image overflowing on small phones`.

---

## Never commit these

- API keys (OpenRouter)
- Passwords
- The Telegram bot token
- `.env` files

`.gitignore` already blocks `.env*` and `node_modules`. If you paste a key into a file by
accident, delete the line **before** you commit. If it is already pushed, change the key
immediately — deleting the commit is not enough.

---

## If something goes wrong

| Message | What it means | Fix |
|---|---|---|
| `Authentication failed` | The stored credential expired | `git push` again and finish the browser sign-in |
| `Updates were rejected` | GitHub has commits you do not have | `git pull --rebase` then push |
| `Author identity unknown` | No name or email set | `git config --global user.name "victorzahar"` and `git config --global user.email "348199852+victorzahar@users.noreply.github.com"` |
| `src refspec does not match any` | You have not committed yet | `git add .` then `git commit -m "..."` |
| `Your local changes would be overwritten` | Uncommitted work in the way | `git stash`, do the pull, then `git stash pop` |
| Merge conflict | Two branches changed the same lines | Open the file, keep the right lines, delete the `<<<<<<<` markers, then `git add .` and `git commit` |

**Undo things:**

```powershell
git restore .                     # throw away uncommitted changes
git checkout main                 # go back to the working version
git log --oneline                 # see the history
```

You cannot destroy anything permanently — GitHub keeps every version.

---

## Useful links

- Repo: https://github.com/victorzahar/ofures-closet
- Pull requests: https://github.com/victorzahar/ofures-closet/pulls
- Actions (if it breaks): https://github.com/victorzahar/ofures-closet/actions
- Settings: https://github.com/victorzahar/ofures-closet/settings
