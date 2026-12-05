import { ArrowRightIcon, KanbanSquareIcon, ListTodoIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer, PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { db } from "@/server/db";
import { getProjectByKey } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ProjectPage({ params }: { params: Promise<{ ws: string; key: string }> }) {
  const { ws, key } = await params;
  const actor = await requireActor();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  try {
    project = await getProjectByKey(db, actor, ws, key);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  const sections = [
    {
      // No date/member to pass here, so this links to the board's own route rather than `boardLink` (which requires a date) — the board defaults to today.
      href: `/w/${ws}/p/${key}/board`,
      icon: KanbanSquareIcon,
      title: "Board",
      description: "Each member's plan and end-of-day report for a day, open blockers, items over estimate and a summary over a date range.",
      link: "Open board",
    },
    {
      href: `/w/${ws}/p/${key}/work-items`,
      icon: ListTodoIcon,
      title: "Work items",
      description: "Every task, bug and feature in this project: filter by status, type, assignee or tag, and create new ones.",
      link: "Open work items",
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title={
          <>
            <span className="flex items-baseline gap-3">
              <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
                {project.key}
              </span>
              <span className="text-xl font-bold tracking-normal [word-spacing:0.06em]">
                {project.name}
                <span className="sr-only"> ({project.key})</span>
              </span>
            </span>
          </>
        }
        description={project.archivedAt !== null ? "This project is archived." : "Plan the day on the board, track the work in work items."}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map(({ href, icon: Icon, title, description, link }) => (
          <Card key={href}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <h2>{title}</h2>
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={href} className={cn(buttonVariants({ variant: "outline" }))}>
                {link}
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
