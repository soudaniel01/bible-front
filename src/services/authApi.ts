import { clearAccessToken, setAccessToken } from "@/lib/authStorage";
import { apiFetch } from "@/lib/http";

export type MeResponse = {
  id?: string;
  email?: string;
  role?: string;
  name?: string;
  [k: string]: any;
};

type LoginResponse = {
  accessToken?: string;
  access_token?: string;
  expiresIn?: number;
  refreshToken?: string;
  refreshExpiresIn?: number;
  [k: string]: any;
};

export async function login(email: string, password: string): Promise<void> {
  const data = await apiFetch<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  const token = data.accessToken ?? data.access_token;
  if (!token) throw new Error("Resposta inválida do servidor");

  setAccessToken(token);
}

export async function register(name: string, email: string, password: string): Promise<void> {
  await apiFetch("/api/users", {
    method: "POST",
    body: { name, email, password },
  });
}

export async function me(): Promise<MeResponse> {
  return apiFetch<MeResponse>("/api/auth-test/me", { auth: true });
}

export async function logout(): Promise<void> {
  try {
    await apiFetch("/api/auth/logout", { method: "POST" });
  } finally {
    clearAccessToken();
  }
}

