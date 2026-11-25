import { cookies } from "next/headers";

const BASE_URL = process.env.POS_API_BASE_URL || "http://127.0.0.1:8000/api";
export const AUTH_COOKIE_NAME = "pos_access_token";

interface PosFetchOptions extends RequestInit {
  usePublicToken?: boolean;
}

export async function posFetch(endpoint: string, options: PosFetchOptions = {}) {
  const { usePublicToken = false, headers: customHeaders, ...restOptions } = options;

  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const token = sessionToken || (usePublicToken ? process.env.POS_PUBLIC_READ_TOKEN : undefined);

  const headers = new Headers(customHeaders);
  headers.set("Accept", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(`${BASE_URL}${endpoint}`, {
    ...restOptions,
    headers,
    cache: "no-store",
  });
}