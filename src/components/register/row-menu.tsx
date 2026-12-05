"use client";

import { EllipsisIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

/**
 * A register row's occasional actions, folded into one menu behind a quiet icon button named
 * "Actions for <row>". The trigger spins while one of its actions runs. Items that need a dialog set
 * the row's own dialog state; the dialog lives outside the menu, so it stays open after the menu closes.
 */
export function RowMenu({ label, busy, children }: { label: string; busy?: boolean; children: React.ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button type="button" variant="ghost" size="icon-sm" aria-label={label} loading={busy} className="text-muted-foreground hover:text-foreground aria-expanded:text-foreground" />}
      >
        {!busy && <EllipsisIcon aria-hidden="true" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-52">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
