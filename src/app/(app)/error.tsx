"use client";

import { TriangleAlertIcon } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

/** An unexpected error on an app page: say so plainly, and offer a retry or a way home. */
export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageContainer>
      <Empty className="border bg-background">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TriangleAlertIcon />
          </EmptyMedia>
          <EmptyTitle>Something went wrong</EmptyTitle>
          <EmptyDescription>The page could not load. Try again, or go back to Today.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-2">
          <Button onClick={reset}>Try again</Button>
          <Link href="/today" className={buttonVariants({ variant: "outline" })}>
            Go to Today
          </Link>
        </EmptyContent>
      </Empty>
    </PageContainer>
  );
}
