import { clearAccessToken, getAccessToken, setAccessToken } from "@/lib/authStorage";

const baseUrl = import.meta.env.VITE_AUTH_API_URL as string | undefined;

export type ApiFetchOptions = {
  method?: string;
  body?: any;
  auth?: boolean;
  headers?: Record<string, string>;
};

let refreshInFlight: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  if (!baseUrl) return false;

  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const res = await fetch(`${baseUrl}/api/auth/refresh`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) return false;

      const data = (await res.json().catch(() => null)) as any;
      const token = (data?.accessToken ?? data?.access_token) as string | undefined;
      if (!token) return false;

      setAccessToken(token);
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

function toErrorMessage(data: any, fallback: string): string {
  const msg = data?.message ?? data?.error ?? data?.error_description;
  if (typeof msg === "string" && msg.trim()) return msg;
  return fallback;
}

export async function apiFetch<T>(path: string, opts: ApiFetchOptions = {}): Promise<T> {
  if (!baseUrl) {
    throw new Error("VITE_AUTH_API_URL não configurada");
  }

  const doRequest = async (hasRetried: boolean): Promise<T> => {
    const headers: Record<string, string> = {
      ...(opts.headers ?? {}),
    };

    let body: BodyInit | undefined;
    const method = (opts.method ?? (opts.body !== undefined ? "POST" : "GET")).toUpperCase();

    if (opts.body !== undefined) {
      if (opts.body instanceof FormData) {
        body = opts.body;
      } else {
        if (!("Content-Type" in headers)) headers["Content-Type"] = "application/json";
        body = JSON.stringify(opts.body);
      }
    }

    if (opts.auth) {
      const token = getAccessToken();
      if (!token) {
        throw new Error("UNAUTHORIZED");
      }
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body,
      credentials: "include",
    });

    if (res.status === 401 && opts.auth) {
      if (hasRetried) {
        clearAccessToken();
        throw new Error("UNAUTHORIZED");
      }

      const refreshed = await refreshAccessToken();
      if (!refreshed) {
        clearAccessToken();
        throw new Error("UNAUTHORIZED");
      }

      return doRequest(true);
    }

    if (!res.ok) {
      const fallback = `${res.status} ${res.statusText}`.trim();
      const data = await res.json().catch(() => null);
      throw new Error(toErrorMessage(data, fallback));
    }

    const text = await res.text();
    if (!text) return undefined as T;
    return JSON.parse(text) as T;
  };

  return doRequest(false);
}

