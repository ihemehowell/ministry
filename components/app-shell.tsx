"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* detached sidebar — desktop */}
      <aside className="hidden lg:block lg:w-72 shrink-0 p-4">
        <div className="sticky top-4 h-[calc(100vh-2rem)]">
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </div>
      </aside>

      {/* mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-4 top-4 bottom-4 w-72">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0 p-4 lg:pl-0">
        <div className="lg:pl-4">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          {children}
        </div>
      </main>
    </div>
  );
}