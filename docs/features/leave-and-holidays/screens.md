# Leave and holidays: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/leave`: my leave days

- Titled "My leave", with a Back button.
- **Add leave:** date and part (Full day, Morning or Afternoon; Full day unless changed). A date that already has leave shows an error.
- **Recorded leave:** my leave days, latest first, each with date and part. A full day prints its date in red; past days are grey and marked "Past".
- Leave for today or later has a **Remove** action, which asks for confirmation first. Past leave has none here, even for leads and admins: someone else who is their lead or admin removes it from the board.

## Project board: record or remove leave for a member

- Leads see a **Record leave** action on each member row of their project's board. Workspace admins see it on every board in their workspace, and the Super Admin on every board. Plain members do not.
- It opens the same date and part form as `/leave` inline, for that member, set to the board's date and Full day, with **Save** and **Cancel**.
- A member row on leave for the board's date shows a **Remove leave** action instead, to the same people. It asks for confirmation first.
- A member on half-day leave shows a "Half-day leave (AM)" or "(PM)" tag.

See [project-board](../project-board/screens.md).

## `/w/[ws]/settings`: Holidays tab (workspace admins)

- Shown to workspace admins and the Super Admin.
- **Add holiday:** date and name (up to 100 characters), on one line. A date that already has a holiday shows an error.
- **Holidays:** the workspace's holidays in date order, each with its date in red and its name.
- Each holiday has a **Remove** action, which asks for confirmation first and says the date stops being a day off.
