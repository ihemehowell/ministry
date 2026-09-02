import { ArrowUpRight, CheckCircle2, Clock3, Mail } from "lucide-react";

const assignments = [
  { title: "Reflection: Spiritual Warfare", session: "Session 1", due: "15 Aug 2026", status: "Submitted" },
  { title: "Ministering with compassion", session: "Session 3", due: "17 Aug 2026", status: "Submitted" },
  { title: "Healing and deliverance practice journal", session: "Session 4", due: "24 Aug 2026", status: "Due soon" },
];

export default function AssignmentsPage() {
  const openCount = assignments.filter((assignment) => assignment.status !== "Submitted").length;
  return (
    <div className="space-y-6">
      <div>
        <p className="label">{openCount} assignment{openCount === 1 ? "" : "s"} to complete</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">Assignments</h2>
        <p className="mt-2 text-sm text-ink-muted">Keep your reflections and practical exercises in one place.</p>
      </div>
      <div className="space-y-3">
        {assignments.map((assignment) => {
          const submitted = assignment.status === "Submitted";
          return (
            <article key={assignment.title} className="card flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${submitted ? "bg-tan/30 text-accent" : "bg-primary text-surface"}`}>
                {submitted ? <CheckCircle2 className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-ink">{assignment.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{assignment.session} · Due {assignment.due}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${submitted ? "bg-tan/20 text-primary" : "bg-accent/10 text-accent"}`}>
                  {!submitted && <Clock3 className="h-3.5 w-3.5" />}{assignment.status}
                </span>
                {!submitted && <button aria-label={`Open ${assignment.title}`} className="rounded-full p-2 text-accent hover:bg-tan/20"><ArrowUpRight className="h-4 w-4" /></button>}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}