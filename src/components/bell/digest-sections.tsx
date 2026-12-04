import Link from "next/link";
import { boardLink } from "@/lib/links";
import type { DigestMember, EodDigestPayload } from "@/lib/notifications";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-2" aria-label={title}>
      <h4 className="text-xs font-semibold uppercase text-muted-foreground">{title}</h4>
      <ul className="mt-0.5 space-y-0.5 text-sm">{children}</ul>
    </section>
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
      <Link href={boardLink(wsSlug, projectKey, date, m.userId)} onClick={onNavigate} className="underline-offset-2 hover:underline">
        {m.name}
      </Link>
    );
  }

  return (
    <div className="mt-1 border-l-2 pl-3">
      {payload.noPlan && (
        <Section title="No plan">
          {payload.noPlan.map((m) => (
            <li key={m.userId}>{memberLink(m)}</li>
          ))}
        </Section>
      )}
      {payload.missingEod && (
        <Section title="Missing EOD">
          {payload.missingEod.map((m) => (
            <li key={m.userId}>{memberLink(m)}</li>
          ))}
        </Section>
      )}
      {payload.unfinished && (
        <Section title="Unfinished entries">
          {payload.unfinished.map((e) => (
            <li key={`${e.userId}-${e.workItemId}`}>
              {memberLink(e)}: {projectKey}-{e.number} {e.title}{" "}
              <span className="text-muted-foreground">({e.status === "partial" ? "Partial" : "Not done"})</span>
              {e.eodNote && <span className="block text-xs text-muted-foreground">{e.eodNote}</span>}
            </li>
          ))}
        </Section>
      )}
      {payload.openBlockers && (
        <Section title="Open blockers">
          {payload.openBlockers.map((b) => (
            <li key={b.blockerId}>
              {projectKey}-{b.number} {b.title}
              <span className="block text-xs text-muted-foreground">
                {b.description} (raised by {b.raisedByName} on {b.raisedOn})
              </span>
            </li>
          ))}
        </Section>
      )}
      {payload.overEstimate && (
        <Section title="Over estimate">
          {payload.overEstimate.map((i) => (
            <li key={i.workItemId}>
              {projectKey}-{i.number} {i.title}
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
