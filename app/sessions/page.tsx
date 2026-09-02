import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { SESSIONS } from "@/lib/data";

export default function SessionsPage() {
  const attended = SESSIONS.filter((session) => session.status === "Present").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="label">MSHD · 2026 cohort</p>
          <h2 className="mt-1 font-serif text-2xl text-ink">Your learning journey</h2>
        </div>
        <p className="text-sm text-ink-muted">{attended} of {SESSIONS.length} sessions attended</p>
      </div>

      <div className="space-y-3">
        {SESSIONS.map((session) => {
          const present = session.status === "Present";
          return (
            <article key={session.n} className="card flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 sm:w-28 sm:shrink-0 sm:flex-col sm:items-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-lg font-semibold text-surface">
                  {session.n}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{session.date}</p>
                  <p className="text-xs text-ink-muted">{session.day}</p>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-6 text-ink">{session.title}</p>
                <p className="mt-1 text-xs text-ink-muted">{session.speaker}</p>
              </div>
              <div className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
                present ? "border-secondary bg-tan/20 text-primary" : "border-accent/30 bg-accent/10 text-accent"
              }`}>
                {present ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
                {session.status}
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-xl2 border border-secondary/50 bg-surface/60 p-4 text-sm text-ink-muted">
        <CalendarDays className="h-5 w-5 shrink-0 text-accent" />
        <p>Sessions are held daily from 5:30 PM to 7:30 PM during the cohort.</p>
      </div>
    </div>
  );
}