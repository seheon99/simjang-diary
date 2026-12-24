# Triage Status

Use the **Status** field on the [심장 GitHub Project](https://github.com/users/seheon99/projects/5) for triage. Use GitHub Issue Types for categories.

| Skill role | Action |
| --- | --- |
| `needs-triage` | Set Status to `Needs Triage`. |
| `needs-info` | Set Status to `Needs Info`. |
| `ready-for-agent` | Set Status to `Ready for Agent`. |
| `ready-for-human` | Set Status to `Ready for Human`. |
| `wontfix` | Explain the decision and close the issue as not planned. There is no dedicated Status. |

The board also has `Backlog`, `In progress`, and `Done`. Use the current Status options from the project. For the triage skill's `bug` category use Issue Type `Bug`, and for `enhancement` use `Feature`. Use `Task` for implementation tickets, including bug fixes.

When a skill calls for applying a triage label, apply the corresponding action above. If the issue is missing from the project, add it with `gh project item-add 5 --owner seheon99 --url <issue-url> --format json`. Look up the project ID with `gh project view 5 --owner seheon99 --format json` and the Status field and option IDs with `gh project field-list 5 --owner seheon99 --format json`. Update the existing item with `gh project item-edit --id <item-id> --project-id <project-id> --field-id <status-field-id> --single-select-option-id <option-id>`. Project operations require access to the board.
