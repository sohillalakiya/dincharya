/** The URL of a work item's detail page. */
export function workItemLink(wsSlug: string, key: string, number: number): string {
  return `/w/${wsSlug}/p/${key}/work-items/${number}`;
}
