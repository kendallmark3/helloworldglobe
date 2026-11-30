# Intent Workbench Starter

A blank app for building anything with **Progressive IDE** through [Intent Workbench](https://github.com/kendallmark3/intent-workbench). No code yet, only the files a run needs.

**Clone it → point the workbench at it → run INTENT-001, 002, 003 … → push.** You don't need VS Code or the Claude CLI; you only need a Claude license.

## 1. Clone (the only manual step)

```bash
git clone https://github.com/kendallmark3/intent-workbench-starter my-app
cd my-app
git remote remove origin   # this repo is a starter: your app gets its own GitHub repository in step 4
```

## 2. Point the workbench at it

Start Intent Workbench (`npm start` in the workbench, then http://localhost:4317) and select the `my-app` folder as the repository.

## 3. Run the progressive intents

| Run | What you paste |
| --- | --- |
| **INTENT-001** | The smallest thing you can look at: an Outcome and how you'll know it works (Success / Evidence). |
| **INTENT-002 … 005** | One delta at a time, written after you look at the last result: what you observed, what to keep, what to change. |

For each one: **Preview → Approve intent and run → review the evidence → push the branch → pull request.** Each run gets its own `intent/<slug>-<id>` branch and writes its evidence to `intent/evidence/`. `main` only changes through the pull request.

## 4. Push the whole stack

In the workbench, **Create GitHub repository** gives the app its own repository (private by default) and pushes `main`. From then on each intent arrives there as a pull request.

## What's in here

| File | Purpose |
| --- | --- |
| `.claude/CLAUDE.md` | Repo rules: read the intent first, build the smallest useful change, always write tests. |
| `hooks/pre-implement.sh` | The gate. It refuses to run unless the intent states an **Outcome** and its **Success / Evidence**. |
| `context/` | Architecture, business rules, glossary, integrations and security notes. Fill these in only if a run needs them. |
| `templates/` | Feature, delta, bug and architecture templates for writing intents. |

`intent/current-feature.md` is not included. The workbench writes it from what you paste in INTENT-001.

Built on [intent-drive-starter](https://github.com/kendallmark3/intent-drive-starter). Learn more at [LearnTeachMaster.org](https://learnteachmaster.org).
