import { Mail, MapPin, Pencil, UserRound } from "lucide-react";
import { PROFILE } from "@/lib/data";

const details = [
  ["Email address", PROFILE.email, Mail],
  ["Country", PROFILE.country, MapPin],
  ["Church", PROFILE.church, UserRound],
];

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="label">Account settings</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">Your profile</h2>
      </div>
      <section className="card">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary font-serif text-xl text-surface">
            {PROFILE.fullName.split(" ").map((name) => name[0]).join("")}
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-xl text-ink">{PROFILE.fullName}</h3>
            <p className="mt-1 text-sm text-ink-muted">@{PROFILE.username}</p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary px-4 py-2 text-xs font-medium text-primary hover:border-accent hover:bg-tan/20">
            <Pencil className="h-3.5 w-3.5" /> Edit profile
          </button>
        </div>
        <div className="mt-6 grid gap-4 border-t border-secondary/30 pt-6 sm:grid-cols-2">
          {details.map(([label, value, Icon]) => (
            <div key={label as string} className="flex gap-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div><p className="label">{label as string}</p><p className="mt-1 text-sm text-ink">{value as string}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h3 className="font-serif text-lg text-ink">Enrollment</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><p className="label">Attendance type</p><p className="mt-1 text-sm text-ink">{PROFILE.attendanceType}</p></div>
          <div><p className="label">Enrolled</p><p className="mt-1 text-sm text-ink">{PROFILE.enrolled}</p></div>
        </div>
      </section>
    </div>
  );
}