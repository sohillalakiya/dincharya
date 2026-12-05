import { Logo } from "@/components/logo";

/** Login and change-password: a centred card under the app's logo, which links back to `/`. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-muted/60 to-background p-6">
      <Logo className="text-lg" />
      <div className="w-full max-w-sm">{children}</div>
      <p className="text-center text-xs text-muted-foreground">Daily plans, end-of-day updates and project boards.</p>
    </main>
  );
}
