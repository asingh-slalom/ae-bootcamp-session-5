---
description: "Execute instructions from the current GitHub Issue step"
agent: "tdd-developer"
tools: ["search", "read", "edit", "execute", "web", "todo"]
---

# Execute Step from GitHub Issue

Execute the activity instructions from the current GitHub Issue step in a Test-Driven Development workflow.

## Input

Issue number (optional): ${input:issue-number:Enter issue number (leave empty to auto-detect)}

## Workflow

### 1. Locate the Exercise Issue

If no issue number is provided:
- Run `gh issue list --state open` to find open issues
- Identify the main exercise issue (title contains "Exercise:")
- Extract the issue number

### 2. Retrieve Issue Content

- Run `gh issue view <issue-number> --comments` to get the full issue with all comments
- Parse the issue body and comments to find step instructions

### 3. Execute Activities Systematically

For each `:keyboard: Activity:` section in the current step:
- Follow Test-Driven Development (RED-GREEN-REFACTOR) principles
- Write tests FIRST, then implement to pass them
- Run tests after each implementation to verify
- Make incremental, testable changes

**SCOPE BOUNDARY:**
- Do NOT create or run Playwright UI tests in this prompt
- For UI test work, hand off to `/create-ui-tests` and `/run-ui-tests` (auto-switches to `test-engineer`)

### 4. Do NOT Commit or Push

Changes should NOT be committed or pushed automatically. Use `/commit-and-push` for that workflow.

### 5. Provide Next Commands

After completing all activities, recommend next steps in this specific order:

**If the current step requires UI workflow:**
1. `/create-ui-tests` (creates UI tests)
2. `/run-ui-tests` (executes and validates UI tests)
3. `/validate-step {step-number}` (validates success criteria)

**If UI workflow is not required:**
1. `/validate-step {step-number}` (validates success criteria)

**IMPORTANT:** Never recommend `/validate-step` before required UI prompts are complete.

## Testing Scope

Follow the Testing Scope constraints from `.github/copilot-instructions.md`:
- Backend API changes: Write Jest tests FIRST (RED-GREEN-REFACTOR)
- Frontend component features: Write React Testing Library tests FIRST, then implement
- Leave Playwright UI tests to the test-engineer agent via `/create-ui-tests`
