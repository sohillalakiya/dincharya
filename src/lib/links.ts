/** The URL of a work item's detail page. */
export function workItemLink(wsSlug: string, key: string, number: number): string {
  return `/w/${wsSlug}/p/${key}/work-items/${number}`;
}

/** Work items list Assignee filter value: the viewer's own items plus unassigned ones. */
export const ASSIGNEE_MINE = "mine";
/** Work items list Assignee filter value: unassigned items only. */
export const ASSIGNEE_NONE = "none";

/** The URL of a project's Work items list, optionally filtered by assignee (a user id, `ASSIGNEE_MINE` or `ASSIGNEE_NONE`). */
export function workItemsLink(wsSlug: string, key: string, assigneeId?: string): string {
  const base = `/w/${wsSlug}/p/${key}/work-items`;
  return assigneeId ? `${base}?${new URLSearchParams({ assigneeId }).toString()}` : base;
}

/** The URL of the project board's Day tab for one date, optionally filtered to one member. */
export function boardLink(wsSlug: string, key: string, date: string, memberId?: string, tagIds?: string[]): string {
  const query = new URLSearchParams({ date });
  if (memberId) query.set("member", memberId);
  if (tagIds && tagIds.length > 0) query.set("tagIds", tagIds.join(","));
  return `/w/${wsSlug}/p/${key}/board?${query.toString()}`;
}
