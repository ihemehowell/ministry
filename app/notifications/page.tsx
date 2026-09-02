import { Bell, CheckCircle2 } from "lucide-react";
import { NOTIFICATIONS } from "@/lib/data";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="label">{NOTIFICATIONS.length} recent updates</p>
        <h2 className="mt-1 font-serif text-2xl text-ink">Notifications</h2>
      </div>
      <div className="card divide-y divide-secondary/30 p-0">
        {NOTIFICATIONS.map((notification) => (
          <article key={`${notification.title}-${notification.date}`} className="flex gap-4 p-5 sm:p-6">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tan/30 text-accent">
              <Bell className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <h3 className="text-sm font-medium leading-5 text-ink">{notification.title}</h3>
                <time className="shrink-0 text-xs text-ink-muted">{notification.date} · {notification.time}</time>
              </div>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{notification.body}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" /> Available in materials
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}