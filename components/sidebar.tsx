"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, LogOut } from "lucide-react";
import { NAV } from "@/lib/data";
import { WhatsAppMark, YouTubeMark, FacebookMark } from "@/components/brand-icons";

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col rounded-xl2 bg-primary text-surface shadow-xl">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-tan" />
          <p className="font-serif text-[15px] leading-tight tracking-wide">
            MIV SCHOOL OF
            <br />
            HEALING &amp; DELIVERANCE
          </p>
        </div>
        <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-tan/80">
          MSHD · 2026
        </p>
        <div className="mt-5 h-px bg-tan/40" />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-tan/15 text-surface"
                  : "text-surface/60 hover:bg-surface/5 hover:text-surface"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-tan" />
              )}
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <div className="mb-3 h-px bg-tan/40" />
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-surface/60 hover:bg-surface/5 hover:text-surface">
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
        <div className="mt-4 flex items-center gap-4 px-3 text-surface/40">
          <WhatsAppMark className="h-4 w-4 cursor-pointer hover:text-tan" />
          <YouTubeMark className="h-4 w-4 cursor-pointer hover:text-tan" />
          <FacebookMark className="h-4 w-4 cursor-pointer hover:text-tan" />
        </div>
      </div>
    </div>
  );
}