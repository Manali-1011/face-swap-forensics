
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BadgeCheck,
  Blocks,
  ChevronRight,
  CircleHelp,
  FileSearch,
  Fingerprint,
  LayoutDashboard,
  ScanFace,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Video Analysis", href: "/analyze", icon: ScanFace },
  { label: "Evidence Verification", href: "/verify", icon: FileSearch },
];

export function AppShell({ children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#101013] text-zinc-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-white/[0.08] bg-[#141417] lg:flex">
        <Link
          href="/"
          className="flex h-[82px] items-center gap-3 border-b border-white/[0.08] px-6"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600/15 text-rose-400 ring-1 ring-rose-500/30">
            <Fingerprint size={23} />
          </div>
          <div>
            <p className="text-lg font-bold tracking-[0.2em]">
              TRACE <span className="text-rose-500">X</span>
            </p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.23em] text-zinc-500">
              Digital Forensics
            </p>
          </div>
        </Link>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                    active
                      ? "bg-rose-500/10 font-medium text-rose-400 ring-1 ring-rose-500/20"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                  {active && <ChevronRight className="ml-auto" size={15} />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 px-4">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
            System
          </p>
          <div className="space-y-4 px-3 py-2 text-sm text-zinc-500">
            <div className="flex items-center gap-3">
              <Blocks size={17} /> Blockchain registry
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck size={17} /> Evidence integrity
            </div>
          </div>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#1a1a1f] p-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="text-xs font-medium text-zinc-300">
                Prototype environment
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-zinc-500">
              ML inference and blockchain registry are not connected yet.
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2 px-1 text-[11px] text-zinc-600">
            <CircleHelp size={14} />
            <span>TRACE X · Research prototype</span>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-white/[0.08] bg-[#101013]/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Fingerprint className="text-rose-500" size={24} />
            <span className="font-bold tracking-widest">
              TRACE <span className="text-rose-500">X</span>
            </span>
          </div>

          <div className="hidden items-center gap-2 text-xs text-zinc-500 lg:flex">
            <Activity size={15} className="text-rose-400" />
            Digital evidence analysis platform
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-wider text-zinc-400">
              Research build
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/10 text-xs font-semibold text-rose-400">
              TX
            </div>
          </div>
        </header>

        <div className="border-b border-white/[0.06] bg-[#141417] px-4 py-2.5 lg:hidden">
          <nav className="flex gap-2 overflow-x-auto">
            {navigation.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                  pathname === href
                    ? "bg-rose-500/10 text-rose-400"
                    : "text-zinc-400"
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <main className="mx-auto w-full max-w-[1500px] p-5 sm:p-8">
          {children}

          <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] py-5 text-[11px] text-zinc-600">
            <span>TRACE X · Face Swap Analysis & Evidence Verification</span>
            <span className="flex items-center gap-2">
              <BadgeCheck size={14} />
              Prototype — not for legal conclusions
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
