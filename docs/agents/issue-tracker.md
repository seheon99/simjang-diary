# GitHub Issues

Use `gh` with `seheon99/simjang-diary`. Check the target with `gh repo view --json nameWithOwner` before creating issues. PRs as a request surface: no.

| GitHub Issue Type | What to capture |
| --- | --- |
| Feature | New functionality and its requirements. Use as a parent for implementation Tasks. |
| Bug | Observed problem and expected behavior. Use as a parent for fix Tasks. |
| Task | A concrete implementation unit deliverable in one PR. Link it under a Feature or Bug when applicable. A Task can also stand alone. A bug fix is a Task with subtype `fix`. |

Set the GitHub Issue Type with `gh issue create --type <type>` or `gh issue edit <number> --type <type>`. If GitHub cannot apply the requested type, tell the maintainer. Keep project Status separate from issue type. See [Triage Status](triage-labels.md).

- Publish specs as Feature or Bug issues. Publish implementation tickets as Tasks. Record the Task subtype in the issue body (`Subtype: fix`, for example).
- Read tickets with `gh issue view <number> --json number,title,body,issueType,comments,projectItems`.
- Link Tasks with `gh issue create --parent <parent>` or `gh issue edit <parent> --add-sub-issue <task>`.
- Record blockers with `gh issue edit <task> --add-blocked-by <blocker>`. A Task becomes unblocked when all blockers are closed.
- Reference the Task in its PR description with `Closes #<task>`. Track parent completion against its own requirements.

## Task branches

Use `<subtype>/<task-number>/<slug>`, for example `fix/28/correct-word-order`. The nine subtypes are `feat`, `fix`, `refactor`, `docs`, `test`, `ci`, `build`, `chore`, and `style`.

Enable the versioned hook from the repository root in each clone.

```sh
git config --local core.hooksPath .githooks
```

The hook checks destination branch names for every pushed ref. Each checked name requires an allowed subtype, a positive decimal issue number without leading zeros, and one nonempty Git-valid slug segment. It exempts `main`, `evidence/*`, deletions, and non-branch refs such as tags. It checks syntax locally. Issue existence, type, subtype in the issue body, commit messages, and PR contents require separate review.
