/** The URL of a work item's detail page. */
export function workItemLink(wsSlug: string, key: string, number: number): string {
  return `/w/${wsSlug}/p/${key}/work-items/${number}`;
}

/** The URL of the project board's Day tab for one date, optionally filtered to one member. */
export function boardLink(wsSlug: string, key: string, date: string, memberId?: string, tagIds?: string[]): string {
  const query = new URLSearchParams({ date });
  if (memberId) query.set("member", memberId);
  if (tagIds && tagIds.length > 0) query.set("tagIds", tagIds.join(","));
  return `/w/${wsSlug}/p/${key}/board?${query.toString()}`;
}
