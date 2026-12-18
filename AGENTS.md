# aether-status

This Upptime repository publishes service availability and response times.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first commit in a session.
Reviewers use [REVIEW.md](REVIEW.md).

## Commands

- Check the change with `bash scripts/verify.sh` with Python 3 and PyYAML.
- Before pushing, check the proposed PR with `bun scripts/pr-check.ts`. The contributor guide shows the arguments.

## Hard rules

- Work from a Paperclip task and read the governing spec first. Start with [Uptime schedule spec](_bmad-output/specs/spec-uptime-schedule/SPEC.md).
- Change `main` through a pull request. Agents may edit `.github/workflows/` through a pull request.
- Keep secrets and personal data out of git. Use the repo’s existing secret configuration.
- Use the repository’s release path. Deployment belongs to the operator or its release automation.
- Change monitor configuration in `.upptimerc.yml`. Keep generated status data and pages owned by Upptime.
- The verification script validates YAML and checks the workflow schedules against the configuration.
