---
description: "Run UI tests and summarize failures"
agent: "test-engineer"
tools: ["read", "execute", "todo"]
---

# Run UI Tests and Analyze Failures

Execute Playwright UI tests and provide failure analysis with root cause categorization.

## Prerequisites

### REQUIRED Before Running Tests

**Step 1: Install Playwright Dependencies**

Run this command FIRST (especially after container rebuild):
```bash
npm run test:ui:install --workspace=frontend
```

**Ubuntu/Linux Environment Note:**
- `test:ui:install` is MANDATORY in Ubuntu/Linux environments
- Must perform `playwright install --with-deps chromium` before running tests
- Now includes automatic bounded Ubuntu repo remediation for common Yarn key issue
- Includes one automatic retry if initial install fails

**Install Failure Protocol:**
- If `test:ui:install` fails after automated remediation and retry:
  - STOP immediately
  - Report an environment blocker
  - Include the failing command and key error lines
  - Do NOT perform ad-hoc package hunting or broad OS troubleshooting
  - Do NOT continue to run Playwright tests after failed dependency install

**Step 2: Start Application Servers**

Ensure both backend and frontend are running:
```bash
# From repo root
npm start
```

Verify servers are listening:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

## Workflow

### 1. Install Dependencies (if not already done)

```bash
npm run test:ui:install --workspace=frontend
```

### 2. Verify Servers Are Running

- Check that `npm start` is active in another terminal
- Confirm backend responds at `http://localhost:5000/api/todos`
- Confirm frontend loads at `http://localhost:3000`

### 3. Run UI Tests

Execute the Playwright test suite:
```bash
npm run test:ui --workspace=frontend
```

### 4. Capture Test Results

- Record total tests run
- Record passed tests
- Record failed tests
- Record skipped tests
- Capture failure details (error messages, stack traces)

### 5. Analyze Failures

For each failure, categorize the root cause:

**Application Code Defect:**
- Feature not implemented correctly
- API returning wrong data
- UI state not updating
- Business logic error

**Test Code Defect:**
- Selector no longer valid
- Timing issue (flaky wait)
- Incorrect assertion
- Test setup problem

**Environment Defect:**
- Server not running
- Dependencies missing
- Network issue
- Configuration problem

### 6. Provide Summary Report

```
🎭 UI Test Results

**Status:** PASS | FAIL | PARTIAL

**Summary:**
- Total: X tests
- Passed: Y tests ✅
- Failed: Z tests ❌
- Skipped: N tests ⏭️

**Failures (if any):**

1. **Test:** "Should create a new todo item"
   - **Error:** Element not found: [data-testid="add-todo-button"]
   - **Category:** Test Code Defect
   - **Likely Cause:** Selector changed in recent refactor
   - **Recommendation:** Update selector in page object

2. **Test:** "Should handle API error gracefully"
   - **Error:** Timeout waiting for error message
   - **Category:** Application Code Defect
   - **Likely Cause:** Error handling not implemented
   - **Recommendation:** Implement error state in component

**Next Steps:**
- Fix identified defects
- Re-run with `/run-ui-tests`
- Once passing, proceed to `/validate-step`
```

## Troubleshooting

**If tests won't run:**
- Verify `npm run test:ui:install --workspace=frontend` completed successfully
- Check both backend and frontend servers are running
- Review Playwright configuration in `playwright.config.js`

**If tests are flaky:**
- Review wait conditions (use state-based waits)
- Check for race conditions
- Verify selectors are stable

## References

- Testing Guidelines: `.github/docs/testing-guidelines.md`
- Playwright Config: `packages/frontend/playwright.config.js`
