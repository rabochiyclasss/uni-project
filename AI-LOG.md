# AI-LOG

How AI was used in this project (requirement A5): the tools used and the key prompts for each increment.
Only key prompts are logged (the one that generated the main code, prompts that changed the approach, and bug-fix prompts), not every small follow-up.

## Tools used in the project
- Claude (claude.ai / Claude Code), GitHub Copilot, Gemini

---

## Template (copy for every increment)

### P0: Foundation
**Tools:**
1. Claude

**Key prompts**
1. prompt - "Read the attached PRD.md. For every increment in Section 6 (P0, P0-D, P0-C, P1 … P14)
write a GitHub issue in Markdown with:
- Title: "<ID>: <increment name>"
- Body: the user story; the acceptance criteria as a task list ("- [ ] When …, then …");
  a "Depends on" line; a "Definition of Done" line: "All items of DoD.md Part A are Yes,
  checked in the pull request".
- Labels: increment (+ docs for P0-D and P0-C).
Copy the acceptance criteria word for word, do not invent new ones.
Output each issue as a separate block so I can paste it into GitHub."

output - created set of issues

**Changed or rejected by hand:**
- <what was changed and why> / "Output accepted after review, no manual changes."

---
