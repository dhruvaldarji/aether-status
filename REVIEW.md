# Review instructions

Read the linked task, spec, and PR evidence first. Check scope, correctness,
data safety, and privacy. Check the repository-specific evidence named in CONTRIBUTING.md.

| Severity | Meaning | Merge |
|---|---|---|
| Critical | Data loss, privacy exposure, access bypass, or broken production deploy | Fix first |
| High | Incorrect main-path behavior, missing required visual evidence, or missing bug regression test | Fix first |
| Medium | Incorrect edge behavior or maintainability issue with a concrete cost | Follow-up |
| Low | Small improvement | Follow-up |

Give the severity, file and line, failing input, observed result, and proposed
fix. Leave metadata and automated checks to their existing checks. Skip
hypotheticals that require a hostile repository writer, isolated style
preferences, and requests for tests on docs, config, or copy alone.
