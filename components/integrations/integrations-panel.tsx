"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Link2,
  Loader2,
  LogIn,
  PlugZap,
  RefreshCw,
  Unplug,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { ApiError, api } from "@/lib/api";
import { cn } from "@/lib/utils";

type ProviderId = "meta" | "google";

type Integration = {
  provider: ProviderId;
  label: string;
  oauthConfigured: boolean;
  missingConfig: string[];
  sandboxAvailable: boolean;
  connected: boolean;
  status: "disconnected" | "needs_account" | "active" | "expired" | "error";
  mode: "sandbox" | "live";
  credentialSource: "oauth" | "platform" | null;
  externalUserName: string | null;
  account: { id: string; name: string | null; currency: string | null } | null;
  page: { id: string; name: string | null } | null;
  lastError: string | null;
  lastCheckedAt: string | null;
};

type AccountsResponse = {
  accounts: { id: string; name: string; currency: string | null; sandbox?: boolean; testAccount?: boolean }[];
  pages: { id: string; name: string }[];
};

type TestResponse = { ping: { campaigns: { id: string; name: string; status: string }[] } };

const PROVIDER_META: Record<ProviderId, { logo: string; connectLabel: string; blurb: string }> = {
  meta: {
    logo: "/illustrations/landing/integrations/meta.svg",
    connectLabel: "Hubungkan dengan Facebook",
    blurb: "Agen membuat kampanye Facebook & Instagram Ads berstatus PAUSED, lalu menunggu persetujuan Anda.",
  },
  google: {
    logo: "/illustrations/landing/integrations/google-ads.svg",
    connectLabel: "Hubungkan dengan Google",
    blurb: "Agen membuat kampanye Search Google Ads dan membaca performanya setiap hari.",
  },
};

const STATUS: Record<Integration["status"], { label: string; className: string }> = {
  disconnected: { label: "Belum terhubung", className: "bg-muted text-muted-foreground" },
  needs_account: { label: "Pilih akun iklan", className: "bg-amber-100 text-amber-800" },
  active: { label: "Terhubung", className: "bg-emerald-100 text-emerald-800" },
  expired: { label: "Perlu dihubungkan ulang", className: "bg-red-100 text-red-800" },
  error: { label: "Bermasalah", className: "bg-red-100 text-red-800" },
};

const CALLBACK_MESSAGES: Record<string, { type: "success" | "error" | "info"; title: string }> = {
  connected: { type: "success", title: "Akun iklan terhubung" },
  needs_account: { type: "info", title: "Terhubung. Pilih akun iklan yang akan dipakai." },
  cancelled: { type: "info", title: "Proses menghubungkan dibatalkan" },
  error: { type: "error", title: "Gagal menghubungkan akun iklan" },
};

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Terjadi kesalahan.";
}

function AccountPicker({ integration, onDone }: { integration: Integration; onDone: () => void }) {
  const queryClient = useQueryClient();
  const accounts = useQuery({
    queryKey: ["integrations", integration.provider, "accounts"],
    queryFn: () => api<AccountsResponse>(`/integrations/${integration.provider}/accounts`),
  });
  const [accountId, setAccountId] = useState(integration.account?.id ?? "");
  const [pageId, setPageId] = useState(integration.page?.id ?? "");

  const save = useMutation({
    mutationFn: () =>
      api(`/integrations/${integration.provider}`, {
        method: "PUT",
        json: integration.provider === "meta" && pageId ? { accountId, pageId } : { accountId },
      }),
    onSuccess: () => {
      toast.add({ type: "success", title: "Akun iklan disimpan" });
      queryClient.invalidateQueries({ queryKey: ["integrations"] });
      onDone();
    },
    onError: (error) => toast.add({ type: "error", title: "Gagal menyimpan akun", description: errorMessage(error) }),
  });

  if (accounts.isPending) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Memuat akun iklan…
      </p>
    );
  }
  if (accounts.isError) {
    return <p className="text-sm text-red-700">{errorMessage(accounts.error)}</p>;
  }

  const list = accounts.data.accounts;
  const selectClass =
    "h-10 w-full rounded-[4px] border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

  return (
    <form
      className="flex flex-col gap-3 rounded-lg border bg-muted/30 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate();
      }}
    >
      {list.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Akun login ini belum punya akun iklan. Untuk demo, pakai tombol akun sandbox.
        </p>
      ) : (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Akun iklan
          <select className={selectClass} value={accountId} onChange={(e) => setAccountId(e.target.value)} required>
            <option value="" disabled>
              Pilih akun iklan
            </option>
            {list.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} · {a.id}
                {a.currency ? ` · ${a.currency}` : ""}
                {a.sandbox || a.testAccount ? " · sandbox" : ""}
              </option>
            ))}
          </select>
        </label>
      )}

      {integration.provider === "meta" && accounts.data.pages.length > 0 && (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Halaman Facebook untuk materi iklan
          <select className={selectClass} value={pageId} onChange={(e) => setPageId(e.target.value)}>
            <option value="">Tanpa Halaman</option>
            {accounts.data.pages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!accountId || save.isPending}>
          {save.isPending && <Loader2 className="animate-spin" />}
          Simpan
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onDone}>
          Batal
        </Button>
      </div>
    </form>
  );
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const queryClient = useQueryClient();
  const meta = PROVIDER_META[integration.provider];
  const status = STATUS[integration.status];
  const [picking, setPicking] = useState(false);
  const [lastTest, setLastTest] = useState<TestResponse["ping"] | null>(null);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["integrations"] });

  const connect = useMutation({
    mutationFn: () => api<{ url: string }>(`/integrations/${integration.provider}/connect`),
    onSuccess: ({ url }) => window.location.assign(url),
    onError: (error) => toast.add({ type: "error", title: "Tidak bisa memulai login", description: errorMessage(error) }),
  });

  const sandbox = useMutation({
    mutationFn: () => api<TestResponse>(`/integrations/${integration.provider}/sandbox`, { method: "POST" }),
    onSuccess: ({ ping }) => {
      setLastTest(ping);
      toast.add({ type: "success", title: `${integration.label} terhubung ke akun sandbox` });
      refresh();
    },
    onError: (error) => toast.add({ type: "error", title: "Gagal memakai akun sandbox", description: errorMessage(error) }),
  });

  const test = useMutation({
    mutationFn: () => api<TestResponse>(`/integrations/${integration.provider}/test`, { method: "POST" }),
    onSuccess: ({ ping }) => {
      setLastTest(ping);
      toast.add({ type: "success", title: "Koneksi berfungsi", description: `${ping.campaigns.length} kampanye terbaca.` });
      refresh();
    },
    onError: (error) => {
      toast.add({ type: "error", title: "Tes koneksi gagal", description: errorMessage(error) });
      refresh();
    },
  });

  const disconnect = useMutation({
    mutationFn: () => api(`/integrations/${integration.provider}?revoke=true`, { method: "DELETE" }),
    onSuccess: () => {
      setLastTest(null);
      toast.add({ type: "success", title: `${integration.label} diputuskan` });
      refresh();
    },
    onError: (error) => toast.add({ type: "error", title: "Gagal memutuskan", description: errorMessage(error) }),
  });

  const busy = connect.isPending || sandbox.isPending || test.isPending || disconnect.isPending;
  const needsAccount = integration.status === "needs_account" || picking;
  const broken = integration.status === "expired" || integration.status === "error";

  return (
    <article className="flex flex-col gap-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6">
      <header className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border bg-background">
          <Image src={meta.logo} alt="" width={28} height={28} className="size-7 object-contain" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold">{integration.label}</h2>
            <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", status.className)}>{status.label}</span>
            {integration.connected && (
              <Badge variant="outline" className="gap-1">
                <FlaskConical className="size-3" />
                {integration.mode === "sandbox" ? "Sandbox" : "Live"}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{meta.blurb}</p>
        </div>
      </header>

      {integration.connected && (
        <dl className="grid gap-3 rounded-lg bg-muted/40 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Akun iklan</dt>
            <dd className="font-medium">
              {integration.account ? `${integration.account.name ?? "Tanpa nama"} · ${integration.account.id}` : "Belum dipilih"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Terhubung sebagai</dt>
            <dd className="font-medium">{integration.externalUserName ?? "-"}</dd>
          </div>
          {integration.provider === "meta" && (
            <div>
              <dt className="text-muted-foreground">Halaman Facebook</dt>
              <dd className="font-medium">{integration.page?.name ?? integration.page?.id ?? "Belum dipilih"}</dd>
            </div>
          )}
          <div>
            <dt className="text-muted-foreground">Mata uang</dt>
            <dd className="font-medium">{integration.account?.currency ?? "-"}</dd>
          </div>
        </dl>
      )}

      {broken && integration.lastError && (
        <p className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          {integration.lastError}
        </p>
      )}

      {lastTest && (
        <p className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          API merespons. {lastTest.campaigns.length} kampanye ada di akun ini
          {lastTest.campaigns.length > 0 && `: ${lastTest.campaigns.map((c) => `${c.name} (${c.status})`).join(", ")}`}.
        </p>
      )}

      {integration.connected && integration.credentialSource === "oauth" && needsAccount && (
        <AccountPicker integration={integration} onDone={() => setPicking(false)} />
      )}

      {!integration.oauthConfigured && !integration.sandboxAvailable && (
        <p className="text-sm text-amber-800">
          Belum dikonfigurasi di backend: {integration.missingConfig.join(", ")}.
        </p>
      )}

      <footer className="flex flex-wrap gap-2">
        {(!integration.connected || broken) && (
          <Button
            onClick={() => connect.mutate()}
            disabled={busy || !integration.oauthConfigured}
            title={integration.oauthConfigured ? undefined : `Belum diisi: ${integration.missingConfig.join(", ")}`}
          >
            {connect.isPending ? <Loader2 className="animate-spin" /> : <Link2 />}
            {broken ? "Hubungkan ulang" : meta.connectLabel}
          </Button>
        )}

        {integration.sandboxAvailable && (!integration.connected || integration.credentialSource !== "platform") && (
          <Button variant="outline" onClick={() => sandbox.mutate()} disabled={busy}>
            {sandbox.isPending ? <Loader2 className="animate-spin" /> : <FlaskConical />}
            Pakai akun sandbox tim
          </Button>
        )}

        {integration.connected && integration.account && (
          <Button variant="outline" onClick={() => test.mutate()} disabled={busy}>
            {test.isPending ? <Loader2 className="animate-spin" /> : <PlugZap />}
            Tes koneksi
          </Button>
        )}

        {integration.connected && integration.credentialSource === "oauth" && !needsAccount && (
          <Button variant="ghost" onClick={() => setPicking(true)} disabled={busy}>
            <RefreshCw />
            Ganti akun
          </Button>
        )}

        {integration.connected && (
          <Button
            variant="ghost"
            className="text-red-700 hover:bg-red-50 hover:text-red-800"
            onClick={() => {
              if (window.confirm(`Putuskan ${integration.label}? Agen tidak bisa lagi membuat atau memantau iklan di platform ini.`)) {
                disconnect.mutate();
              }
            }}
            disabled={busy}
          >
            {disconnect.isPending ? <Loader2 className="animate-spin" /> : <Unplug />}
            Putuskan
          </Button>
        )}
      </footer>
    </article>
  );
}

/** Shows the toast for ?provider=&status=&message= set by the backend OAuth callback, once. */
function useCallbackToast() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const shown = useRef(false);

  useEffect(() => {
    const status = params.get("status");
    if (!status || shown.current) return;
    shown.current = true;
    const message = CALLBACK_MESSAGES[status] ?? CALLBACK_MESSAGES.error;
    const provider = params.get("provider") === "google" ? "Google Ads" : "Meta Ads";
    toast.add({ type: message.type, title: `${provider}: ${message.title}`, description: params.get("message") ?? undefined });
    queryClient.invalidateQueries({ queryKey: ["integrations"] });
    router.replace(pathname, { scroll: false });
  }, [params, pathname, queryClient, router]);
}

export function IntegrationsPanel() {
  useCallbackToast();
  const integrations = useQuery({
    queryKey: ["integrations"],
    queryFn: () => api<{ mode: string; integrations: Integration[] }>("/integrations"),
    staleTime: 0,
  });

  if (integrations.isPending) {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-xl border bg-muted/40" />
        ))}
      </div>
    );
  }

  if (integrations.isError) {
    const error = integrations.error;
    const reauth = error instanceof ApiError && error.reauth;
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed p-6">
        <p className="flex items-center gap-2 font-medium">
          <AlertTriangle className="size-4 text-amber-600" />
          {reauth ? "Sesi ke server berakhir" : "Tidak dapat memuat status integrasi"}
        </p>
        <p className="text-sm text-muted-foreground">{errorMessage(error)}</p>
        {reauth ? (
          <Button onClick={() => signIn(undefined, { callbackUrl: "/dashboard/integrations" })}>
            <LogIn /> Masuk ulang
          </Button>
        ) : (
          <Button variant="outline" onClick={() => integrations.refetch()}>
            <RefreshCw /> Coba lagi
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {integrations.data.integrations.map((integration) => (
          <IntegrationCard key={integration.provider} integration={integration} />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Mode {integrations.data.mode === "live" ? "live" : "sandbox"}: iklan dibuat di akun uji dan tidak tayang ke publik.
        Token disimpan terenkripsi di server dan tidak pernah dikirim ke browser.
      </p>
    </div>
  );
}
