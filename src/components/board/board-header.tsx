/** Project name and key for the board's header, same shape as every other project page's `<h1>`. */
export function BoardHeader({ project }: { project: { name: string; key: string } }) {
  return (
    <h1 className="text-xl font-semibold">
      {project.name} <span className="font-mono text-base text-muted-foreground">({project.key})</span>
    </h1>
  );
}
