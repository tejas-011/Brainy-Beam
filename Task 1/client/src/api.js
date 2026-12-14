const API_BASE = import.meta.env.VITE_API_URL || "";

export async function apiRequest(path, { token, ...options } = {}) {
  const response = await fetch(`${API_BASE}/api${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && token) window.dispatchEvent(new Event("three-whisk:unauthorized"));
    throw new Error(payload.message || "The request could not be completed.");
  }
  return payload;
}
