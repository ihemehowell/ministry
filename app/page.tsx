import Link from "next/link";
import { ChevronRight, CheckCircle2, Clock, BookOpen } from "lucide-react";
import { PROFILE } from "@/lib/data";


export default function DashboardPage() {
  const firstName = PROFILE.fullName.split(" ")[0];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-xl2 bg-primary p-8 text-surface shadow-sm">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-tan/10" />
        <p className="text-xs uppercase tracking-[0.2em] text-tan">Welcome back</p>
        <h1 className="mt-2 font-serif text-3xl">Peace, {firstName}.</h1>
        <p className="mt-2 max-w-md text-sm text-surface/70">
          You&rsquo;re on session 5 of the MSHD 2026 cohort. Keep your daily
          practice consistent &mdash; discipline is the vessel grace flows
          through.
        </p>
        <Link
          href="/sessions"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-tan px-4 py-2 text-xs font-medium uppercase tracking-wide text-primary transition-colors hover:bg-tan/80"
        >
          View sessions <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Sessions attended", value: "4 / 5", icon: CheckCircle2 },
          { label: "Assignments due", value: "2 open", icon: Clock },
          { label: "Materials available", value: "9 files", icon: BookOpen },
        ].map((s) => (
          <div key={s.label} className="card">
            <s.icon className="h-5 w-5 text-accent" />
            <p className="mt-3 font-serif text-2xl text-ink">{s.value}</p>
            <p className="label mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="font-serif text-lg text-ink">Next session</h2>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-primary text-surface">
            <span className="text-lg font-semibold leading-none">14</span>
            <span className="text-[10px] uppercase tracking-wide text-tan">
              Aug
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-ink">
              Faith, the Word, and the Power of the Holy Spirit in Healing and
              Deliverance
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              5:30 PM &ndash; 7:30 PM &middot; Rev. Sunday Awe
            </p>
          </div>
          <span className="rounded-full border border-secondary bg-tan/20 px-3 py-1 text-xs font-medium text-primary">
            Upcoming
          </span>
        </div>
      </div>
    </div>
  );
}