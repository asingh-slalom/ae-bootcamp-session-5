---
description: "Validate that all success criteria for the current step are met"
agent: "code-reviewer"
tools: ["search", "read", "execute", "web", "todo"]
---

# Validate Step Success Criteria

Validate that all success criteria for the specified step have been met.

## Input

Step number (REQUIRED): ${input:step-number:Enter the step number (e.g., 5-0, 5-1, 5-2)}

## Workflow

### 1. Locate the Exercise Issue

- Run `gh issue list --state open` to find open issues
- Identify the main exercise issue (title contains "Exercise:")
- Extract the issue number

### 2. Retrieve Issue with Comments

- Run `gh issue view <issue-number> --comments` to get full issue content
- Store the complete issue and comments for parsing

### 3. Find the Target Step

- Search through the issue content to locate "# Step ${input:step-number}:"
- Extract the full step content, including all subsections

### 4. Extract Success Criteria

- Locate the "Success Criteria" section within the target step
- Parse each criterion (usually bullet points or numbered items)
- Create a checklist of all criteria to validate

### 5. Validate Each Criterion

For each success criterion:
- Check the current workspace state against the requirement
- Verify files exist, tests pass, features work as described
- Run relevant commands or tests if needed
- Mark as ✅ (complete) or ❌ (incomplete)

### 6. Report Validation Results

Provide a structured report:
- **Step:** ${input:step-number}
- **Overall Status:** PASS or FAIL
- **Criteria Results:**
  - ✅ Criterion 1: [description] - Verified
  - ✅ Criterion 2: [description] - Verified
  - ❌ Criterion 3: [description] - Not complete (specific guidance)

### 7. Provide Guidance for Incomplete Items

For any incomplete criteria:
- Explain what is missing or incorrect
- Suggest specific actions to resolve
- Reference relevant files or commands

## Success Indicators

- All criteria marked ✅
- Tests passing (unit, integration, and UI if applicable)
- No lint errors
- Code follows project patterns

## Next Steps

If validation PASSES:
- Ready to commit and push with `/commit-and-push {branch-name}`

If validation FAILS:
- Address incomplete criteria
- Re-run validation after fixes
