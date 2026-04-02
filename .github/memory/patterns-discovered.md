# Patterns Discovered

Recurring patterns, conventions, and insights found in this codebase. Add entries when you discover something reusable — a bug pattern, an initialization convention, a test structure, or an API quirk.

**How to use:** Add new patterns at the bottom of the relevant section. Reference specific files where the pattern appears.

---

## Pattern Template

```markdown
### [Pattern Name]

**Context:** Where / when this pattern appears
**Problem:** What goes wrong without this pattern
**Solution:** The correct approach
**Example:**
\`\`\`js
// code example
\`\`\`
**Related files:** List of relevant files
```

---

## Initialization Patterns

### Service Initialization: Empty Array vs. Null

**Context:** In-memory data stores in the Express backend (`packages/backend/src/app.js`)

**Problem:** Initializing a todos collection as `null` instead of `[]` causes runtime errors when array methods (`.map()`, `.filter()`, `.find()`) are called before any todos are added. The app crashes on the first GET request with `TypeError: Cannot read properties of null`.

**Solution:** Always initialize in-memory collections as empty arrays, not null or undefined.

**Example:**
```js
// ❌ Wrong — crashes on first read
let todos = null;

// ✅ Correct — safe to call array methods immediately
let todos = [];
```

**Related files:**
- `packages/backend/src/app.js` — main todos array initialization
- `packages/backend/__tests__/app.test.js` — tests that catch this at startup

---

## Test Patterns

*(Add entries here as patterns are discovered during TDD cycles)*

---

## API Patterns

*(Add entries here as API conventions and quirks are discovered)*

---

## Frontend Patterns

*(Add entries here as React component and state management patterns are discovered)*
