import { BarChart3, CheckCircle2, FileText, Target } from "lucide-react";
import { SESSIONS, PROFILE } from "@/lib/data";

export default function ReportPage() {
  const attended = SESSIONS.filter((session) => session.status === "Present").length;
  const percentage = Math.round((attended / SESSIONS.length) * 100);
  const stats = [
    { label: "Attendance", value: `${percentage}%`, icon: CheckCircle2 },
    { label: "Sessions attended", value: `${attended}`, icon: BarChart3 },
    { label: "Cohort", value: "MSHD 2026", icon: Target },
  ];
  return (
    <div className="space-y-6">
      <div>
        <p className="label">Progress overview</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">My report</h2>
        <p className="mt-2 text-sm text-ink-muted">A snapshot of your participation in the MSHD cohort.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <stat.icon className="h-5 w-5 text-accent" />
            <p className="mt-3 font-serif text-2xl text-ink">{stat.value}</p>
            <p className="label mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
      <section className="card">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-accent" />
          <h3 className="font-serif text-lg text-ink">Attendance report</h3>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-secondary/40">
          <div className="h-full rounded-full bg-accent" style={{ width: `${percentage}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-xs text-ink-muted">
          <span>{attended} attended</span><span>{SESSIONS.length - attended} upcoming</span>
        </div>
        <p className="mt-6 border-t border-secondary/30 pt-4 text-sm leading-6 text-ink-muted">
          Keep showing up, {PROFILE.fullName.split(" ")[0]}. Consistent participation helps you get the most from each teaching and practical session.
        </p>
      </section>
    </div>
  );
}