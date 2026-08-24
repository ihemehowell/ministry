"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { NAV, PROFILE } from "@/lib/data";

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const current = NAV.find((item) => item.href === pathname);
  const initials = PROFILE.fullName
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <header className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          className="rounded-lg border border-secondary/50 bg-surface p-2 lg:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>
        <h1 className="font-serif text-2xl text-ink">
          {current?.label ?? "MSHD"}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-secondary/50 bg-surface px-3 py-1.5 sm:flex">
          <Search className="h-3.5 w-3.5 text-ink-muted" />
          <input
            placeholder="Search"
            className="w-32 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
          />
        </div>
        <Link
          href="/profile"
          className="flex items-center gap-2 rounded-full border border-secondary/50 bg-surface py-1 pl-1 pr-3 hover:border-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-surface">
            {initials}
          </span>
          <span className="text-sm text-ink">{PROFILE.fullName}</span>
        </Link>
      </div>
    </header>
  );
}