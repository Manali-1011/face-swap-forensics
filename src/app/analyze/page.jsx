
"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  FileVideo,
  Film,
  Info,
  ScanFace,
  ShieldAlert,
  Upload,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function AnalyzePage() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");

  function handleFile(selectedFile) {
    if (!selectedFile) return;

    setError("");

    if (!selectedFile.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    if (selectedFile.size > 200 * 1024 * 1024) {
      setError("Please select a video smaller than 200 MB.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  }

  function clearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setFile(null);
    setPreviewUrl("");
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  const fileSize = file
    ? file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(1)} KB`
    : "";

  return (
    <AppShell>
      <div className="space-y-7">
        <section>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-rose-400">
            Investigation / Module 01
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Video Analysis
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Upload a video to prepare it for frame extraction and face-swap
            analysis. The deep-learning inference service will be connected
            separately.
          </p>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.75fr]">
          <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-400">
                <Upload size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-white">Video input</h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Select a local video file
                </p>
              </div>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            {!file ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-6 flex min-h-[250px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/10 px-5 text-center transition hover:border-rose-500/50 hover:bg-rose-500/[0.03]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-400">
                  <FileVideo size={26} />
                </div>

                <p className="mt-5 text-sm font-medium text-zinc-200">
                  Choose a video to get started
                </p>

                <p className="mt-2 text-xs leading-5 text-zinc-500">
                  Click to browse files on your computer
                </p>

                <span className="mt-5 rounded-lg border border-white/10 px-4 py-2 text-xs text-zinc-300">
                  Browse files
                </span>

                <p className="mt-4 text-[10px] text-zinc-600">
                  Video files · Maximum 200 MB
                </p>
              </button>
            ) : (
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-black/20">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Film className="shrink-0 text-rose-400" size={20} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-200">
                        {file.name}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {fileSize}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={clearFile}
                    aria-label="Remove selected video"
                    className="rounded-lg p-2 text-zinc-500 hover:bg-white/5 hover:text-white"
                  >
                    <X size={17} />
                  </button>
                </div>

                <video
                  key={previewUrl}
                  src={previewUrl}
                  controls
                  preload="metadata"
                  className="max-h-[420px] w-full bg-black"
                />

                <div className="flex items-center gap-2 p-3 text-xs text-emerald-400">
                  <CheckCircle2 size={15} />
                  Video loaded locally for preview
                </div>
              </div>
            )}

            {error && (
              <p className="mt-4 flex items-center gap-2 text-xs text-rose-400">
                <AlertCircle size={15} />
                {error}
              </p>
            )}

            <div className="mt-5 rounded-lg border border-amber-500/15 bg-amber-500/[0.04] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                <Info size={15} />
                Analysis service not connected
              </div>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                Selecting a video currently creates a local preview only. No
                frames are classified and no authenticity verdict is generated.
              </p>
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
              <h2 className="font-semibold text-white">Analysis pipeline</h2>
              <p className="mt-1 text-xs text-zinc-500">
                Planned processing stages
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    n: "01",
                    title: "Video preprocessing",
                    description: "Read video metadata and sample frames",
                  },
                  {
                    n: "02",
                    title: "Face localization",
                    description: "Locate and crop faces in sampled frames",
                  },
                  {
                    n: "03",
                    title: "Deep-learning inference",
                    description: "Evaluate frames with a trained model",
                  },
                  {
                    n: "04",
                    title: "Report generation",
                    description: "Summarize predictions and timestamps",
                  },
                ].map((step) => (
                  <div key={step.n} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-black/20 text-[10px] text-rose-400">
                      {step.n}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-300">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-zinc-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Clock3 size={18} className="text-rose-400" />
                <h2 className="font-semibold text-white">Current status</h2>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/10 p-4">
                <div className="rounded-lg bg-amber-500/10 p-2 text-amber-400">
                  <ShieldAlert size={19} />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    Awaiting backend
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Model inference is unavailable
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                A real analysis result requires a trained model and a connected
                backend. This page does not infer whether a video is genuine.
              </p>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
