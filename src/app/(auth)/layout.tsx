import { Suspense } from "react";
import { SignInLeaf, TodayLeaf } from "./leaf";

/**
 * Login and change-password: one sheet on the paper, today's calendar leaf (with the name at its foot)
 * beside the ruled form. Below `lg` the leaf folds into a band above the form.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-8 sm:px-6">
      <div className="grid w-full max-w-sm gap-8 lg:max-w-none lg:w-auto lg:grid-cols-[300px_24rem] lg:gap-x-14 lg:gap-y-10">
        <Suspense fallback={<SignInLeaf />}>
          <TodayLeaf />
        </Suspense>
        <div className="lg:self-start lg:pt-[30px]">{children}</div>
        <p className="border-t pt-3 text-xs text-muted-foreground lg:col-span-2">
          Daily plans, end-of-day updates and project boards.
        </p>
      </div>
    </main>
  );
}
