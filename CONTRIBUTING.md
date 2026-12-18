# Contributing

1. Read the Paperclip task and the repo’s governing spec.
2. Branch from `main`. Run the checks listed in [AGENTS.md](AGENTS.md).
3. Fill in the [PR template](.github/pull_request_template.md) by hand. Check the PR metadata before pushing.
4. Open the pull request against `main` and request Devin Review with `gh pr comment --body '/devin review'`.
5. Squash merge after CI passes, Devin completes its analysis, and all review threads are resolved.

## PR metadata

Use Conventional Commits with a `Refs: AET-<n>` footer. Allowed types are
`feat`, `fix`, `chore`, `docs`, `spec`, and `test`. Use the same task
number throughout the branch name, PR title, and PR body.

| Field | Form | Example |
|---|---|---|
| Branch | `<type>/AET-<n>-<slug>` | `docs/AET-3817-contribution-docs` |
| PR title | `<type>(<optional-scope>): <summary> (AET-<n>)` | `docs(aether-status): document contribution checks (AET-3817)` |
| PR body | End with one standalone `Refs: AET-<n>` | `Refs: AET-3817` |

```sh
bun scripts/pr-check.ts --title 'docs(aether-status): document contribution checks (AET-3817)' --body-file pr.md
```

Add `--branch <name>` to check a proposed branch, or `--pr <number>` to check an open PR.

## Evidence

Record evidence under `## Evidence` in the PR body.

- Repo-specific evidence. Show the changed status page on phone and desktop if the change affects its appearance.
- For API or backend changes, include one sample request and response or the relevant test fixture.
- For data-only changes, report counts added, changed, and removed.
- Docs, specs without diagrams, CI, and tooling changes need no visual evidence.

Bug fixes need a test that fails before the fix. Add or update tests for
changed behavior. Docs, config, and copy alone need no new tests.

## Review threads

Reply before resolving each thread. Cite a fix commit, link a follow-up, or
explain why the finding does not apply. Fix high and critical findings before
merge. Defer medium and low findings. Batch fixes in one push. A completed
review on the current head needs no second request. Fix a merged regression in
a small follow-up PR.
