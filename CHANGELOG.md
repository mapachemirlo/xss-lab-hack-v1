# Changelog - Lab XSS

## 2025-11-18 - Documentation Fixes

### Fixed

#### QUICK_START.md
- ❌ **Removed:** Incorrect payload using `<script>` tag (doesn't work with innerHTML)
- ✅ **Added:** Correct payload using `<img onerror>` event handler

#### docs/TROUBLESHOOTING.md
- ❌ **Removed:** Multiple references to `<script>` tags as "correct" solutions
- ✅ **Added:** Warning that `<script>` tags DON'T work in this lab
- ✅ **Added:** 4 working alternatives using event handlers (img onerror, iframe, input autofocus)
- ✅ **Updated:** All example payloads to use event handlers instead of script tags

#### docs/PAYLOADS.md
- ✅ **Enhanced:** Critical warning section about innerHTML behavior
- ✅ **Added:** Clear visual indicators (❌/✅) for what works and what doesn't
- ✅ **Added:** Side-by-side comparison of working vs non-working payloads

#### HTML Files (Language Consistency)
- ✅ **Fixed:** Changed `lang="es"` to `lang="en"` in all HTML files:
  - vulnerable-app/public/index.html
  - attacker-server/public/panel.html
  - attacker-server/public/instructions.html

#### attacker-server/public/malicious.html
- ✅ **Fixed:** Updated malicious link to use `<img onerror>` instead of `<script>` tag

### Added

#### .gitignore Files
- ✅ Created `vulnerable-app/.gitignore` with Node.js patterns
- ✅ Created `attacker-server/.gitignore` with Node.js patterns + captured data patterns

### Summary

All documentation now consistently reflects the **actual behavior** of the lab:
- `<script>` tags are **blocked by innerHTML**
- Event handlers (`onerror`, `onload`, `onfocus`, etc.) **work correctly**
- Language consistency across all HTML files (English)
- Proper .gitignore files for both applications

### Testing Checklist

After these changes, verify:
- [ ] Payloads in QUICK_START.md work as expected
- [ ] TROUBLESHOOTING.md solutions actually solve problems
- [ ] No documentation suggests using `<script>` tags
- [ ] All HTML files declare `lang="en"`
- [ ] .gitignore files exclude node_modules and logs

---

**All inconsistencies have been resolved. Documentation is now accurate and aligned with implementation.**
