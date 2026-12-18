# Repository rules

## Before you open a PR

- **Commit, branch, and PR metadata.** Use a Conventional Commit such as `docs(status): document merge checks` with a `Refs: AET-3675` footer. Check with `git log origin/main..HEAD --format=%B`. Use `<type>/AET-<n>-<slug>`, a title of `<type>(<scope>): <summary> (AET-<n>)`, and an exact standalone `Refs: AET-<n>` body line. Types are `feat`, `fix`, `chore`, `docs`, `spec`, and `test`. A passing example is `docs/AET-3675-document-merge-checks`, `docs(status): document merge checks (AET-3675)`, and `Refs: AET-3675`. Check locally with `git branch --show-current` and compare the proposed title and body to this example.
- **Status verification.** Use `bash scripts/verify.sh` with Python 3 and PyYAML. A passing run parses the workflow YAML and confirms that both schedules match `.upptimerc.yml`.
- **Devin Review and threads.** Request review with `gh pr comment --body '/devin review'`. Use `gh pr view --json headRefOid,statusCheckRollup` to confirm the current head has a successful, completed analysis. A skipped review fails the factory gate. Reply to each review thread with the fix commit, linked follow-up, or reason for rejection. Resolve the threads and batch fixes into one push. A passing PR has zero unresolved threads and green `gh pr checks --required`.
