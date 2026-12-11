# Features

Each feature has its own folder with two docs:
- `screens.md`: what the user sees and can do on each screen.
- `functionality.md`: rules, inputs, edge cases and acceptance criteria.

Shared rules (data model, permissions, error codes, scheduler, configuration) live in [../architecture](../architecture/overview.md).

| Feature | What it covers | Main screens | Sprint |
|---|---|---|---|
| [users-and-auth](users-and-auth/functionality.md) | Login, forced password change, Super Admin seed, several Super Admins, user accounts, workspace roles (Make admin), suggestions when adding an existing user, reset, deactivation, reactivation, removal from a workspace, editing your own name | `/login`, `/change-password`, `/admin`, `/profile`, settings Users tab | 2, 3 |
| [workspaces-and-projects](workspaces-and-projects/functionality.md) | Workspaces and their slugs, workspace schedule, workspace admins, projects, memberships, leads; the app header, Back and loading screens | `/admin`, settings Projects and Schedule tabs, app header | 2, 3 |
| [work-items](work-items/functionality.md) | Work items (Task, Bug, Feature, Improvement, Research, Support), priority, estimates, days worked, overrun, notes, tags (required on create, editable in the Edit form), the list's filters, pages and row menu, deleting items (planned ones too), who sees which items (a member: own and unassigned; Today items private until submitted) | `/w/[ws]/p/[key]/work-items`, work item page, settings Tags tab | 4 |
| [daily-plan-and-eod](daily-plan-and-eod/functionality.md) | Morning plan picking work items, the new work item pop-up ("Create only", "Add to plan & submit"), an emptied plan going back to not submitted, EOD status (Done closes the item), overrun prompt, a final EOD that leaves Today ("Day closed"), read-only past days, day lock, no late marks on days off | `/today` | 5, 6 |
| [blockers](blockers/functionality.md) | Raising and resolving blockers on work items, instant lead alerts | `/today`, work item page, project board | 6 |
| [project-board](project-board/functionality.md) | Who did what on any date in a project, over-estimate items, 30-day member summary, member and tag filters, what each role sees (a member sees only their own row) | `/w/[ws]/p/[key]/board` (Day and Summary tabs) | 7 |
| [notifications](notifications/functionality.md) | Notification types, digests, the bell | header bell | 9 |
| [leave-and-holidays](leave-and-holidays/functionality.md) | Personal leave, leave recorded by leads, workspace holidays | `/leave`, settings Holidays tab, project board | 8 |
| [mcp](mcp/functionality.md) | AI assistant access: personal access tokens, OAuth sign-in for apps such as claude.ai, and the MCP server at `/api/mcp`, with read tools, daily-cycle, work item and leave write tools, a rate limit, a write log and a confirm box for EODs | `/profile` (AI assistant access, Recent activity, Connected apps), `/oauth/consent` | after the pilot |

Work items come before the daily cycle because every plan entry must point to a work item.

The Sprint column says where a feature was first built. Changes made after the pilot deploy (PRs #11 to #27) are recorded in the feature docs themselves.
