import { signOut } from "next-auth/react";

/** Error from the backend proxy, with the flags the UI needs to react. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Session to the backend is gone; the user must sign in again. */
    readonly reauth = false,
    /** Ad platform token expired or was revoked; reconnect that provider. */
    readonly reconnect = false,
    readonly provider?: string,
  ) {
    super(message);
  }
}

type ApiInit = Omit<RequestInit, "body"> & { json?: unknown };

let signingOut = false;

/**
 * The backend token is gone or expired: drop the stale next-auth cookie and
 * send the user to /signin, returning to the current page afterwards.
 */
function endSession() {
  if (signingOut || typeof window === "undefined") return;
  signingOut = true;
  const back = window.location.pathname + window.location.search;
  void signOut({ callbackUrl: `/signin?callbackUrl=${encodeURIComponent(back)}` });
}

/** Calls the backend through /api/backend, e.g. api("/integrations"). */
export async function api<T>(path: string, { json, headers, ...init }: ApiInit = {}): Promise<T> {
  const res = await fetch(`/api/backend${path}`, {
    ...init,
    headers: json === undefined ? headers : { "content-type": "application/json", ...headers },
    body: json === undefined ? undefined : JSON.stringify(json),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok === false) {
    if (data?.reauth) endSession();
    throw new ApiError(
      data?.error ?? `Permintaan gagal (HTTP ${res.status}).`,
      res.status,
      Boolean(data?.reauth),
      Boolean(data?.reconnect),
      data?.provider,
    );
  }
  return data as T;
}
