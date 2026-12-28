# Triage Status

Use the **Status** field on the [GitHub Project board](https://github.com/users/seheon99/projects/6) for triage. Use GitHub Issue Types for categories.

| Skill role | Action |
| --- | --- |
| `needs-triage` | Set Status to `Needs Triage`. |
| `needs-info` | Set Status to `Needs Info`. |
| `ready-for-agent` | Set Status to `Ready for Agent`. |
| `ready-for-human` | Set Status to `Ready for Human`. |
| `wontfix` | Explain the decision and close the issue as not planned. There is no dedicated Status. |

The current Status options are `Backlog`, `Needs Triage`, `Needs Info`, `Ready for Agent`, `Agent in Progress`, `Ready for Human`, and `Done`. Use the current Status options from the project. For the triage skill's `bug` category use Issue Type `Bug`, and for `enhancement` use `Feature`. Use `Task` for implementation tickets, including bug fixes.

When a new issue is created or an existing issue is missing from the project, add it to the GitHub Project and confirm it is on the board before setting Status. Do not set Status until the issue is present in the project. Add it with `gh project item-add 6 --owner seheon99 --url <issue-url> --format json`. Look up the project ID with `gh project view 6 --owner seheon99 --format json` and the Status field and option IDs with `gh project field-list 6 --owner seheon99 --format json`. Update the existing item with `gh project item-edit --id <item-id> --project-id <project-id> --field-id <status-field-id> --single-select-option-id <option-id>`. Project operations require access to the board.
