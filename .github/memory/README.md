# Memory System

This directory is the **working memory** for AI-assisted development on this project. It captures patterns, decisions, and lessons discovered during active development so they can inform future sessions.

---

## Why a Memory System?

GitHub Copilot and other AI assistants have no persistent memory between conversations. Without a structured memory system, every session starts from scratch — rediscovering the same bugs, re-litigating solved design decisions, and repeating the same debugging steps.

This directory solves that by giving the AI a place to **read before acting** and **write before leaving**.

---

## Two Types of Memory

| Type | Location | Purpose | Committed? |
|------|----------|---------|------------|
| **Persistent** | `.github/copilot-instructions.md` | Foundational principles, workflows, agent roles — things that are always true | ✅ Yes |
| **Working** | `.github/memory/` | Discoveries, accumulated patterns, session history — things learned over time | Partially (see below) |

**Persistent memory** is stable: it changes rarely and only when the team agrees on a new approach.

**Working memory** is dynamic: it grows as you develop, capturing what you've learned so the next session can build on it rather than repeat it.

---

## Directory Structure

```
.github/memory/
├── README.md                 ← You are here. Explains the system.
├── session-notes.md          ← Historical summaries of completed sessions (committed)
├── patterns-discovered.md    ← Accumulated code patterns and insights (committed)
└── scratch/
    ├── .gitignore            ← Ignores all files in this directory
    └── working-notes.md      ← Active session notes (NOT committed)
```

---

## File Descriptions

### `session-notes.md` — Historical Session Summaries

**Purpose:** A permanent record of what happened in past development sessions.

**When to update:** At the **end** of a session, after the work is complete and verified.

**What to write:** A concise summary of the session — what was accomplished, what was found, key decisions made, outcomes. Think of it as a changelog for the development process, not just the code.

**Committed to git:** ✅ Yes. This is a historical record shared with the team.

### `patterns-discovered.md` — Accumulated Code Patterns

**Purpose:** Document recurring patterns, anti-patterns, and important conventions found in this codebase.

**When to update:** When you discover something reusable — a bug pattern that keeps appearing, an initialization convention, a test structure that works well, an API quirk.

**What to write:** Structured pattern entries: what it is, where it appears, why it matters, and an example.

**Committed to git:** ✅ Yes. Patterns accumulate over time and are shared across the team.

### `scratch/working-notes.md` — Active Session Notes

**Purpose:** A scratchpad for the current session. Raw notes, hunches, current approach, things to try, blockers.

**When to update:** Continuously during active development — before diving into a task, while investigating, when hitting a blocker.

**What to write:** Anything useful for the current session: what you're working on, what you've tried, what the test output says, what decision you made and why.

**Committed to git:** ❌ No. The `scratch/` directory is git-ignored. This is ephemeral working space.

---

## Workflow: How to Use This System

### Before Starting a Session

1. Read `session-notes.md` — understand what happened in past sessions
2. Read `patterns-discovered.md` — recall known patterns to avoid re-learning
3. Open `scratch/working-notes.md` — start fresh notes for this session

### During a TDD Cycle

- **RED phase**: Note the failing test name, error message, and your hypothesis in `working-notes.md`
- **GREEN phase**: Note what change made it pass; if it reveals a pattern, flag it
- **REFACTOR phase**: If refactoring surfaces a reusable insight, draft it for `patterns-discovered.md`

### During Linting / Code Quality Work

- Note which lint rules fire most frequently in `working-notes.md`
- If a category of lint errors keeps recurring (e.g., missing return types), add it to `patterns-discovered.md`

### During Debugging

- Track your hypothesis chain in `working-notes.md` — what you tried, what it ruled out
- Note root causes when found; these often become patterns

### At the End of a Session

1. Distill `working-notes.md` into a concise summary entry in `session-notes.md`
2. Promote any reusable findings to `patterns-discovered.md`
3. Clear or archive `working-notes.md` for the next session

---

## How AI Reads and Applies These Patterns

When an AI assistant (like GitHub Copilot in agent mode) is given access to these files, it:

1. **Reads `session-notes.md`** to understand recent history — what broke, what was fixed, what decisions were made
2. **Reads `patterns-discovered.md`** to apply known conventions — avoiding known pitfalls and following established patterns
3. **Reads `working-notes.md`** to understand the current session's context and pick up where it left off
4. **Writes to `working-notes.md`** during a session to track progress and decisions
5. **Writes to `session-notes.md`** and `patterns-discovered.md`** at the end to preserve learnings

The goal is **continuity**: each session benefits from all previous sessions, and the AI behaves as a knowledgeable team member rather than starting from zero.

---

## Key Principle: Committed vs. Ephemeral

| File | Git Status | Reason |
|------|-----------|--------|
| `session-notes.md` | Committed | Historical record; team benefit |
| `patterns-discovered.md` | Committed | Accumulated knowledge; team benefit |
| `scratch/working-notes.md` | Git-ignored | Active scratchpad; messy, transient, personal |

The `scratch/` directory is designed to be thrown away. Its value is captured by promoting insights into the committed files at session's end.
