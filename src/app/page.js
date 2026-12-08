
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Clock3,
  FileCheck2,
  Fingerprint,
  Play,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";

const metrics = [
  {
    label: "Videos Analyzed",
    value: "—",
    note: "Analysis service not connected",
    icon: ScanFace,
  },
  {
    label: "Flagged for Review",
    value: "—",
    note: "No model results available",
    icon: ShieldAlert,
  },
  {
    label: "Evidence Verified",
    value: "—",
    note: "Blockchain registry not connected",
    icon: FileCheck2,
  },
];

const workflow = [
  {
    number: "01",
    title: "Upload video",
    description: "Choose a video file for forensic analysis.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Analyze frames",
    description:
      "The planned deep-learning service will examine frames for possible face swaps.",
    icon: ScanFace,
  },
  {
    number: "03",
    title: "Verify evidence",
    description:
      "Calculate a SHA-256 hash and compare it with a trusted registered hash.",
    icon: Fingerprint,
  },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#17171c] p-6 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-rose-600/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              Digital evidence intelligence
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Trust the evidence.
              <br />
              <span className="text-zinc-500">Verify what you see.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
              TRACE X is a research prototype for examining possible
              face-swapped video frames and verifying digital file integrity
              using cryptographic hashes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-rose-500"
              >
                <Play size={16} fill="currentColor" />
                Start video analysis
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/verify"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.07]"
              >
                <Fingerprint size={17} />
                Verify evidence
              </Link>
            </div>
          </div>

          <div className="relative mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                icon: ScanFace,
                title: "Frame analysis",
                sub: "Deep-learning module",
              },
              {
                icon: Fingerprint,
                title: "SHA-256",
                sub: "File integrity check",
              },
              {
                icon: Blocks,
                title: "Blockchain",
                sub: "Planned integration",
              },
            ].map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="rounded-xl border border-white/[0.08] bg-black/20 p-4"
              >
                <Icon size={19} className="text-rose-400" />
                <p className="mt-3 text-sm font-medium text-zinc-200">
                  {title}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">
                System overview
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Project metrics will appear when the services are connected.
              </p>
            </div>

            <span className="rounded-md border border-white/[0.08] px-2.5 py-1.5 text-[10px] text-zinc-500">
              NO LIVE DATA
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {metrics.map(({ label, value, note, icon: Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.08] bg-[#17171b] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-zinc-400">{label}</p>
                  <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2">
                    <Icon size={18} className="text-rose-400" />
                  </div>
                </div>

                <p className="mt-5 text-3xl font-semibold tracking-tight text-white">
                  {value}
                </p>
                <p className="mt-2 text-xs leading-5 text-zinc-500">{note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-white">
                  Investigation workflow
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  From video input to evidence integrity verification
                </p>
              </div>
              <Clock3 size={18} className="text-zinc-500" />
            </div>

            <div className="mt-6 space-y-3">
              {workflow.map(({ number, title, description, icon: Icon }) => (
                <div
                  key={number}
                  className="flex gap-4 rounded-xl border border-white/[0.06] bg-black/10 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] tracking-widest text-rose-400">
                        {number}
                      </span>
                      <h3 className="text-sm font-medium text-zinc-200">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-zinc-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
            <h2 className="font-semibold text-white">Quick actions</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Choose a module to continue.
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href="/analyze"
                className="group flex items-center gap-3 rounded-xl border border-white/[0.08] p-4 transition hover:border-rose-500/30 hover:bg-rose-500/[0.04]"
              >
                <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-400">
                  <ScanFace size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-200">
                    Analyze a video
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Open the analysis workspace
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-zinc-600 transition group-hover:translate-x-1 group-hover:text-rose-400"
                />
              </Link>

              <Link
                href="/verify"
                className="group flex items-center gap-3 rounded-xl border border-white/[0.08] p-4 transition hover:border-rose-500/30 hover:bg-rose-500/[0.04]"
              >
                <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-400">
                  <ShieldCheck size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-200">
                    Check file integrity
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Calculate a SHA-256 hash
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-zinc-600 transition group-hover:translate-x-1 group-hover:text-rose-400"
                />
              </Link>
            </div>

            <div className="mt-5 rounded-lg border border-amber-500/15 bg-amber-500/[0.04] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                <ShieldAlert size={15} />
                Research limitation
              </div>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                A matching hash can establish file integrity against a trusted
                reference. It cannot prove that the video's content is genuine.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
