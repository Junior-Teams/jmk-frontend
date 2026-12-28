"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

const GOAL =
  "Jual 300 botol Kopi Susu Literan bulan ini. Budget iklan maks Rp1,5 juta.";

type ToolCall = {
  name: string;
  result: string;
  warn?: boolean;
};

const TOOL_CALLS: ToolCall[] = [
  { name: "get_product_metrics", result: "HPP Rp9.200 · margin 54%" },
  {
    name: "get_inventory_status",
    result: "Susu sisa 20 L · kurang 25 L",
    warn: true,
  },
  { name: "compute_ad_budget", result: "Aman Rp45rb/hari · maks CPA Rp6.000" },
  { name: "generate_ad_creative", result: "3 variasi iklan siap" },
  { name: "create_campaign_draft", result: "Meta Ads · status PAUSED" },
];

// Phases: 0 typing goal, 1..n tool calls, n+1 waiting approval, n+2 approved.
const APPROVAL_PHASE = TOOL_CALLS.length + 1;
const DONE_PHASE = TOOL_CALLS.length + 2;
const STEP_MS = 1100;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

export default function AgentDemo() {
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    if (phase === 0) {
      if (typed < GOAL.length) {
        const timer = setTimeout(() => setTyped((n) => n + 1), 28);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => setPhase(1), 500);
      return () => clearTimeout(timer);
    }

    const delay =
      phase === APPROVAL_PHASE ? 2200 : phase === DONE_PHASE ? 3200 : STEP_MS;
    const timer = setTimeout(() => {
      if (phase === DONE_PHASE) {
        setTyped(0);
        setPhase(0);
      } else {
        setPhase((p) => p + 1);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [phase, typed, reducedMotion]);

  const currentPhase = reducedMotion ? DONE_PHASE : phase;
  const goalText = reducedMotion ? GOAL : GOAL.slice(0, typed);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,#e4bf88_0%,transparent_55%),radial-gradient(circle_at_80%_90%,#6f584a33_0%,transparent_50%)] blur-2xl"
      />

      <div
        role="img"
        aria-label="Contoh agen Marketify menjalankan tujuan: memeriksa margin dan stok, menghitung budget iklan, membuat draf kampanye, lalu menunggu persetujuan pemilik usaha."
        className="overflow-hidden rounded-3xl border border-brand/15 bg-white/90 shadow-[0_30px_80px_-30px_rgba(74,58,48,0.45)] backdrop-blur"
      >
        <div className="flex items-center justify-between border-b border-brand/10 bg-brand-cream/60 px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
            <span className="flex size-7 items-center justify-center rounded-full bg-brand text-white">
              <Bot className="size-4" />
            </span>
            Agen Marketify
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-brand">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Berjalan
          </span>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-2xl bg-brand-cream/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand/70">
              Tujuan Anda
            </p>
            <p className="mt-1.5 min-h-[3rem] text-sm font-medium leading-6 text-brand-dark">
              {goalText}
              {currentPhase === 0 && (
                <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-brand" />
              )}
            </p>
          </div>

          <ol className="space-y-2">
            {TOOL_CALLS.map((call, index) => {
              const step = index + 1;
              if (currentPhase < step) return null;
              const running = currentPhase === step;

              return (
                <li
                  key={call.name}
                  className="flex animate-in items-center gap-3 rounded-xl border border-brand/10 bg-white px-3 py-2 fade-in slide-in-from-bottom-2 duration-500"
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full",
                      running
                        ? "bg-brand-cream text-brand"
                        : call.warn
                          ? "bg-amber-100 text-amber-700"
                          : "bg-emerald-100 text-emerald-700",
                    )}
                  >
                    {running ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : call.warn ? (
                      <AlertTriangle className="size-3.5" />
                    ) : (
                      <Check className="size-3.5" />
                    )}
                  </span>
                  <code className="shrink-0 font-mono text-[11px] text-brand-dark sm:text-xs">
                    {call.name}()
                  </code>
                  <span className="ml-auto min-w-0 truncate text-right text-xs text-muted-foreground">
                    {running ? "memproses…" : call.result}
                  </span>
                </li>
              );
            })}
          </ol>

          {currentPhase >= APPROVAL_PHASE && (
            <div className="animate-in rounded-2xl border-2 border-brand/20 bg-brand-cream/40 p-4 fade-in zoom-in-95 duration-500">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand">
                <ShieldCheck className="size-4" />
                {currentPhase === DONE_PHASE
                  ? "Disetujui oleh Anda"
                  : "Menunggu persetujuan Anda"}
              </div>
              <p className="mt-2 text-sm font-semibold text-brand-dark">
                Tayangkan kampanye Rp45.000/hari selama 30 hari
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Estimasi 7–9 penjualan/hari · sisa budget Rp150.000 · PO susu
                25 L ikut diajukan
              </p>

              {currentPhase === DONE_PHASE ? (
                <p className="mt-3 flex animate-in items-center gap-2 text-sm font-medium text-emerald-700 fade-in">
                  <Sparkles className="size-4" />
                  Kampanye aktif · biaya iklan tercatat ke pembukuan
                </p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <span className="relative inline-flex items-center rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white">
                    <span className="absolute inset-0 animate-ping rounded-md bg-brand/40" />
                    <span className="relative">Setujui</span>
                  </span>
                  <span className="inline-flex items-center rounded-md border border-brand/20 bg-white px-3 py-1.5 text-xs font-semibold text-brand">
                    Ubah budget
                  </span>
                  <span className="inline-flex items-center rounded-md px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                    Tolak
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
