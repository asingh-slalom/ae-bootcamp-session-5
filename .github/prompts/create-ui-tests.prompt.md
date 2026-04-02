---
description: "Create UI tests for required critical user journeys"
agent: "test-engineer"
tools: ["search", "read", "edit", "execute", "todo"]
---

# Create UI Tests for Critical Journeys

Generate or update UI tests using Playwright for critical user journeys with a strict limit on test count.

## Input

User journeys (optional): ${input:journeys:Describe journeys to test (leave empty for default set)}

## Default Journeys

If no journeys are specified, use this default set:
- Create a new todo item
- Edit an existing todo item
- Toggle todo completion status
- Delete a todo item
- Core error-state handling (at least 1 error-path test)

## Hard Limit: Maximum 5 Tests

**CRITICAL CONSTRAINT:**
- Create a maximum of 5 Playwright tests (`test(...)` or `it(...)` blocks) in this run
- Target 3-5 total tests for optimal coverage without bloat
- Include at least 1 error-path test within the 3-5 total

**If more than 5 candidate scenarios exist:**
- Select the highest-risk 5 scenarios
- List the deferred scenarios in the output (do not create tests for them)
- Do NOT exceed the 5-test limit

## Workflow

### 1. Identify Test Framework Location

- Check `packages/frontend/tests/ui/` for existing Playwright tests
- Review `playwright.config.js` for configuration
- Identify the test file to create or update

### 2. Apply Page Object Model (POM)

- Place reusable interactions and selectors in page object files
- Keep test files scenario-focused and readable
- Avoid duplicating selectors across tests

### 3. Use Stable Selectors and State-Based Waits

**Preferred selectors** (in order of stability):
1. `data-testid` attributes
2. Accessible roles and labels
3. Semantic HTML elements
4. Text content (when unique)

**Avoid:**
- CSS class selectors (fragile)
- Complex CSS/XPath chains

**State-based waits:**
- Use `waitFor` conditions for asynchronous operations
- Ensure elements are visible and enabled before interacting
- Wait for API responses to complete

### 4. Generate Test Scenarios

For each journey (up to 5 total):
- Write a clear test description
- Set up test state (e.g., create prerequisites)
- Execute user actions (click, type, navigate)
- Assert expected outcomes (visible elements, text content, state)
- Clean up if needed

### 5. Verify Test Count

**Before finishing:**
- Count all `test(...)` or `it(...)` blocks in the authored/updated files
- If count > 5, reduce to exactly 5 highest-priority tests
- Do not claim "small scope" if the final count exceeds 5

### 6. Report Generated Tests

Provide a summary:
- Files created or modified
- List of scenarios covered (max 5)
- List of deferred scenarios (if applicable)
- Total test count (must be ≤ 5)

## Output Format

```
✅ UI Tests Created

**Files Modified:**
- packages/frontend/tests/ui/todo-workflows.spec.js

**Scenarios Covered (5/5):**
1. Create a new todo item
2. Edit an existing todo item
3. Toggle todo completion status
4. Delete a todo item
5. Handle error state when API fails

**Deferred Scenarios (if any):**
- Bulk operations
- Filter functionality

**Ready for:** `/run-ui-tests`
```

## References

- Testing Guidelines: `.github/docs/testing-guidelines.md`
- Playwright Config: `packages/frontend/playwright.config.js`
