const API_BASE = "/api";

interface ApiErrorPayload {
  message?: string;
}

function getToken() {
  return window.localStorage.getItem("dkaido_token");
}

export function setToken(token: string | null) {
  if (token) {
    window.localStorage.setItem("dkaido_token", token);
  } else {
    window.localStorage.removeItem("dkaido_token");
  }
}

export async function apiFetch<T = any>(path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers = new Headers(options.headers ?? {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Backend server is offline. Run npm run dev:server.");
  }

  const raw = await response.text();
  let data: T | ApiErrorPayload = {};
  if (raw) {
    try {
      data = JSON.parse(raw) as T;
    } catch {
      data = {
        message: raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      };
    }
  }
  if (!response.ok) {
    const errorData = data as ApiErrorPayload;
    throw new Error(
      typeof errorData.message === "string" && errorData.message.length > 0
        ? errorData.message
        : "Request failed",
    );
  }
  return data as T;
}
