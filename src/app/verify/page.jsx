
"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileCheck2,
  FileSearch,
  FileText,
  Fingerprint,
  Info,
  LoaderCircle,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function VerifyPage() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState("");
  const [expectedHash, setExpectedHash] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleFile(selectedFile) {
    if (!selectedFile) return;

    setFile(selectedFile);
    setHash("");
    setStatus("loading");
    setError("");
    setCopied(false);

    try {
      if (!globalThis.crypto?.subtle) {
        throw new Error(
          "SHA-256 requires a secure browser context. Use localhost or HTTPS."
        );
      }

      const buffer = await selectedFile.arrayBuffer();
      const digest = await crypto.subtle.digest("SHA-256", buffer);
      const hashHex = Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");

      setHash(hashHex);
      setStatus("ready");
    } catch (err) {
      setError(err.message || "Unable to calculate the file hash.");
      setStatus("error");
    }
  }

  function clearFile() {
    setFile(null);
    setHash("");
    setError("");
    setStatus("idle");
    setCopied(false);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function copyHash() {
    if (!hash) return;

    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
    } catch {
      setError("Clipboard access failed. Select and copy the hash manually.");
    }
  }

  const normalizedExpected = expectedHash.trim().toLowerCase();
  const validExpected = /^[a-f0-9]{64}$/.test(normalizedExpected);
  const comparison =
    status === "ready" && validExpected
      ? hash === normalizedExpected
        ? "match"
        : "mismatch"
      : "none";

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
            Investigation / Module 02
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Evidence Verification
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Calculate a file's SHA-256 fingerprint and compare it with a
            reference hash to check whether its contents match.
          </p>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-400">
                <Fingerprint size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-white">File fingerprint</h2>
                <p className="mt-1 text-xs text-zinc-500">
                  SHA-256 cryptographic hash
                </p>
              </div>
            </div>

            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            {!file ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-6 flex min-h-[200px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/10 px-5 text-center transition hover:border-rose-500/50 hover:bg-rose-500/[0.03]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400">
                  <FileSearch size={24} />
                </div>

                <p className="mt-4 text-sm font-medium text-zinc-200">
                  Select evidence file
                </p>

                <p className="mt-2 text-xs text-zinc-500">
                  Choose any file from your computer
                </p>

                <span className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs text-zinc-300">
                  Browse files
                </span>
              </button>
            ) : (
              <div className="mt-6 rounded-xl border border-white/[0.08] bg-black/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white/[0.04] p-3 text-rose-400">
                    <FileText size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-zinc-200">
                      {file.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{fileSize}</p>
                  </div>

                  <button
                    type="button"
                    onClick={clearFile}
                    aria-label="Remove evidence file"
                    className="rounded-lg p-2 text-zinc-500 hover:bg-white/5 hover:text-white"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    SHA-256 hash
                  </p>

                  {status === "loading" ? (
                    <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
                      <LoaderCircle size={15} className="animate-spin" />
                      Calculating hash...
                    </div>
                  ) : status === "ready" ? (
                    <>
                      <p className="mt-3 break-all font-mono text-xs leading-6 text-rose-300">
                        {hash}
                      </p>

                      <button
                        type="button"
                        onClick={copyHash}
                        className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:bg-white/[0.05]"
                      >
                        <Copy size={14} />
                        {copied ? "Copied" : "Copy hash"}
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
            )}

            {error && (
              <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-rose-400">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                {error}
              </p>
            )}

            <div className="mt-5 rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                <CheckCircle2 size={15} />
                Local hash computation
              </div>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                The browser calculates the hash of the selected file's bytes.
                The file is not uploaded to a server by this page.
              </p>
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-400">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Compare reference</h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Compare against a trusted hash
                  </p>
                </div>
              </div>

              <label
                htmlFor="reference-hash"
                className="mt-6 block text-xs font-medium text-zinc-300"
              >
                Expected SHA-256 hash
              </label>

              <textarea
                id="reference-hash"
                value={expectedHash}
                onChange={(event) => setExpectedHash(event.target.value)}
                placeholder="Paste a 64-character SHA-256 hash..."
                rows={4}
                spellCheck={false}
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/20 p-3 font-mono text-xs leading-5 text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-rose-500/50"
              />

              <p className="mt-2 text-[11px] leading-5 text-zinc-500">
                For a meaningful comparison, obtain this hash from a trusted
                source or a previously registered evidence record.
              </p>

              {comparison === "match" && (
                <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <CheckCircle2 size={17} />
                    Hashes match
                  </div>
                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    The file's bytes match the supplied reference hash.
                  </p>
                </div>
              )}

              {comparison === "mismatch" && (
                <div className="mt-4 rounded-xl border border-rose-500/20 bg-rose-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-rose-300">
                    <AlertCircle size={17} />
                    Hashes do not match
                  </div>
                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    The file differs from the supplied reference, or the
                    reference hash may be incorrect.
                  </p>
                </div>
              )}

              {normalizedExpected && !validExpected && (
                <p className="mt-3 text-xs text-amber-300">
                  Enter a valid 64-character hexadecimal SHA-256 hash.
                </p>
              )}

              {comparison === "none" && (
                <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/10 p-4">
                  <p className="text-xs leading-5 text-zinc-500">
                    {status === "ready"
                      ? "Paste a valid reference hash above to compare."
                      : "Select a file and calculate its hash before comparing."}
                  </p>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#17171b] p-5">
              <div className="flex items-center gap-2">
                <Info size={17} className="text-amber-300" />
                <h2 className="text-sm font-semibold text-zinc-200">
                  Important distinction
                </h2>
              </div>
              <p className="mt-3 text-xs leading-6 text-zinc-500">
                A matching hash supports file-integrity verification against
                the reference. It does not prove that a video depicts a real
                event. Blockchain registration, trusted timestamps, and access
                controls have not been implemented yet.
              </p>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
