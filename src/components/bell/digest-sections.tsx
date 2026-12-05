import Link from "next/link";
import { formatDay } from "@/lib/format";
import { boardLink } from "@/lib/links";
import type { DigestMember, EodDigestPayload } from "@/lib/notifications";

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-1">
      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
        <span className="rounded-full bg-muted px-1.5 text-[0.65rem] font-medium tabular-nums">{count}</span>
      </h4>
      <ul className="flex flex-col gap-1.5 text-sm">{children}</ul>
    </section>
  );
}

/** One work item's reference: its code in indigo, as everywhere else, then its title. */
function ItemRef({ projectKey, number, title }: { projectKey: string; number: number; title: string }) {
  return (
    <>
      <span className="font-semibold text-indigo-ink tabular-nums">
        {projectKey}-{number}
      </span>{" "}
      {title}
    </>
  );
}

/**
 * An `eod_digest` notification's contents, each non-empty section on its own. Every member name links
 * to the board for the digest's date, filtered to that member; `onNavigate` lets the bell mark the
 * digest read and close itself when one is followed.
 */
export function DigestSections({ payload, onNavigate }: { payload: EodDigestPayload; onNavigate: () => void }) {
  const { wsSlug, projectKey, date } = payload;

  function memberLink(m: DigestMember) {
    return (
      <Link href={boardLink(wsSlug, projectKey, date, m.userId)} onClick={onNavigate} className="font-medium underline-offset-2 hover:underline">
        {m.name}
      </Link>
    );
  }

  return (
    <div className="mt-2 ml-9 flex flex-col gap-3 rounded-lg bg-muted/40 p-3">
      {payload.noPlan && (
        <Section title="No plan" count={payload.noPlan.length}>
          {payload.noPlan.map((m) => (
            <li key={m.userId}>{memberLink(m)}</li>
          ))}
        </Section>
      )}
      {payload.missingEod && (
        <Section title="Missing EOD" count={payload.missingEod.length}>
          {payload.missingEod.map((m) => (
            <li key={m.userId}>{memberLink(m)}</li>
          ))}
        </Section>
      )}
      {payload.unfinished && (
        <Section title="Unfinished entries" count={payload.unfinished.length}>
          {payload.unfinished.map((e) => (
            <li key={`${e.userId}-${e.workItemId}`}>
              {memberLink(e)}: <ItemRef projectKey={projectKey} number={e.number} title={e.title} />{" "}
              <span className="text-muted-foreground">({e.status === "partial" ? "Partial" : "Not done"})</span>
              {e.eodNote && <span className="block text-xs whitespace-pre-wrap text-muted-foreground">{e.eodNote}</span>}
            </li>
          ))}
        </Section>
      )}
      {payload.openBlockers && (
        <Section title="Open blockers" count={payload.openBlockers.length}>
          {payload.openBlockers.map((b) => (
            <li key={b.blockerId}>
              <ItemRef projectKey={projectKey} number={b.number} title={b.title} />
              <span className="block text-xs text-muted-foreground">
                {b.description} (raised by {b.raisedByName} on {formatDay(b.raisedOn)})
              </span>
            </li>
          ))}
        </Section>
      )}
      {payload.overEstimate && (
        <Section title="Over estimate" count={payload.overEstimate.length}>
          {payload.overEstimate.map((i) => (
            <li key={i.workItemId}>
              <ItemRef projectKey={projectKey} number={i.number} title={i.title} />
              <span className="block text-xs text-muted-foreground">
                {i.daysWorked} days worked, estimate {i.estimateDays}
                {i.originalEstimateDays !== null && i.originalEstimateDays !== i.estimateDays && ` (originally ${i.originalEstimateDays})`}
                {i.latestOverrunReason && `. Reason: ${i.latestOverrunReason}`}
              </span>
            </li>
          ))}
        </Section>
      )}
    </div>
  );
}
