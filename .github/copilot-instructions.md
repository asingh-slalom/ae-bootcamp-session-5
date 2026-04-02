# Copilot Instructions

## Project Context

- Full-stack TODO application with React frontend and Express backend
- Focus on iterative, feedback-driven development
- Current phase: Backend stabilization and frontend feature completion

## Documentation References

Consult these docs to understand the project before making changes:

- [docs/project-overview.md](../docs/project-overview.md) - Architecture, tech stack, and structure
- [docs/testing-guidelines.md](../docs/testing-guidelines.md) - Test patterns and standards
- [docs/workflow-patterns.md](../docs/workflow-patterns.md) - Development workflow guidance

## Development Principles

- **Test-Driven Development**: Follow the Red-Green-Refactor cycle — write a failing test first, then implement to pass it, then refactor
- **Incremental Changes**: Make small, testable modifications; avoid large sweeping changes
- **Systematic Debugging**: Use test failures as guides; read error output carefully before changing code
- **Validation Before Commit**: All tests must pass and there must be no lint errors before committing

## Testing Scope

This project uses unit tests, integration tests, and UI end-to-end tests:

- **Backend**: Jest + Supertest for API testing
- **Frontend**: React Testing Library for component unit/integration tests
- **UI testing**: Playwright for critical user journey automation
- **Manual browser testing**: For exploratory validation and visual checks
- **Reason**: Combine fast feedback (unit/integration) with end-to-end quality confidence (UI tests)

### Testing Approach by Context

- **Backend API changes**: Write Jest tests FIRST, then implement (RED-GREEN-REFACTOR)
- **Frontend component features**: Write React Testing Library tests FIRST for component behavior, then implement (RED-GREEN-REFACTOR). Follow with manual browser testing for full UI flows.
- This is true TDD: Test first, then code to pass the test

## Workflow Patterns

Follow these workflows depending on the type of task:

1. **TDD Workflow**: Write/fix tests → Run → Fail (RED) → Implement → Pass (GREEN) → Refactor
2. **Code Quality Workflow**: Run lint → Categorize issues → Fix systematically → Re-validate
3. **Integration Workflow**: Identify issue → Debug → Test → Fix → Verify end-to-end
4. **UI Testing Workflow**: Define critical journeys → Create UI tests → Run → Debug failures → Validate coverage

## Agent Usage

Use the appropriate specialized agent for each task:

- **tdd-developer**: For implementation and unit/integration TDD cycles. Do NOT create or run Playwright UI tests in this mode.
- **code-reviewer**: For addressing lint errors and code quality improvements.
- **test-engineer**: Owns all Playwright UI test authoring and execution, failure triage, and isolation checks.

## Memory System

- **Persistent Memory**: This file (`.github/copilot-instructions.md`) contains foundational principles and workflows — stable, rarely changed
- **Working Memory**: `.github/memory/` directory contains discoveries and patterns accumulated over time
- During active development, take notes in `.github/memory/scratch/working-notes.md` (not committed)
- At end of session, summarize key findings into `.github/memory/session-notes.md` (committed)
- Document recurring code patterns in `.github/memory/patterns-discovered.md` (committed)
- Read `session-notes.md` and `patterns-discovered.md` at the start of each session to build on prior work
- Reference these files when providing context-aware suggestions

## Workflow Utilities

GitHub CLI commands are available to all modes for workflow automation:

- List open issues: `gh issue list --state open`
- Get issue details: `gh issue view <issue-number>`
- Get issue with comments: `gh issue view <issue-number> --comments`
- The main exercise issue will have "Exercise:" in the title
- Steps are posted as comments on the main issue
- Use these commands when `/execute-step` or `/validate-step` prompts are invoked

## Git Workflow

- Use conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, etc.
- Feature branches: `feature/<descriptive-name>`
- Always stage all changes before committing: `git add .`
- Push to the correct branch: `git push origin <branch-name>`
