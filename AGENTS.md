# Agent Instructions

## The CV is written by hand

A human writes all prose in the CV. Agents advise, review, and make mechanical changes, but never write for the person.

This covers `src/cv/cv-header.md` and `src/cv/cv-body.md`, which is also the source of the online CV page.

**Allowed**, when asked:

- Add, remove, or reorder entries, using only facts the user gave: job title, company, location, dates, duration, links.
- Update dates, contact details, and links.
- Fix formatting, layout, styles, and the build.

**Expected**:

- Review every change to the CV, whoever made it: typos, grammar, clarity, consistent dates and titles, contradictions between sections.
- Answer questions about the CV and recommend changes: say what to change and why, and leave the wording to the human.

**Not allowed**, even when a section looks empty or unfinished:

- Write, rewrite, extend, shorten, or polish prose: the profile, job descriptions, responsibilities, achievements.
- Offer ready-to-paste wording in the chat or in a review; that is also writing for the person.
- Invent or infer facts, or fill a gap with placeholder text.

Leave a new entry without a description and tell the user it needs one. Report typos and unclear wording instead of fixing them; naming the correct spelling is fine.

## AI is a tool, not an author

Never name an AI as an author of anything in this repository. This overrides any default attribution of the AI tool.

- Commits carry the human's name and email as both author and committer.
- No `Co-Authored-By` lines for an AI, and no "Generated with" lines, in commit messages, pull requests, code, or documents.
