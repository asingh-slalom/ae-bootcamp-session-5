---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ["read", "execute", "todo"]
---

# Commit and Push to Feature Branch

Analyze pending changes, generate a conventional commit message, and push to the specified feature branch.

## Input

Branch name (REQUIRED): ${input:branch-name:Enter the feature branch name (e.g., feature/step-5-1)}

## Pre-commit Validation

**If the current step includes required UI workflow:**
- First verify that `npm run test:ui` has passed successfully (or `/run-ui-tests` was successful in the current chat)
- Do not proceed with commit if UI tests are failing

## Workflow

### 1. Analyze Changes

- Run `git status` to see modified, added, and deleted files
- Run `git diff` to review the specific changes
- Identify the type and scope of changes

### 2. Generate Conventional Commit Message

Use the conventional commit format from the Git Workflow in `.github/copilot-instructions.md`:
- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Maintenance task
- `docs:` - Documentation change
- `test:` - Test changes
- `refactor:` - Code restructuring

Examples:
- `feat: add todo edit functionality`
- `fix: resolve todo toggle state bug`
- `test: add integration tests for todo API`
- `chore: update dependencies`

### 3. Create or Switch to Feature Branch

- Check if the branch exists: `git branch --list ${input:branch-name}`
- If it doesn't exist: `git checkout -b ${input:branch-name}`
- If it exists: `git checkout ${input:branch-name}`

### 4. Stage All Changes

- Run `git add .` to stage all modified, new, and deleted files

### 5. Commit with Generated Message

- Run `git commit -m "<generated-message>"`
- Verify commit was successful

### 6. Push to Feature Branch

- Run `git push origin ${input:branch-name}`
- Report the push result

**CRITICAL:** DO NOT commit to `main` or any branch other than the user-provided branch name.

## Output

Provide a summary:
- Branch created/used
- Files changed
- Commit message used
- Push status
