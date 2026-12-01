const SUPABASE_URL = "https://hzbqzfimtroixnldzjeq.supabase.co";
// Supabase anon/publishable key: safe for browser use; authorization is enforced
// by the existing community-session RPCs and row-level security.
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6YnF6ZmltdHJvaXhubGR6amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1OTYzOTEsImV4cCI6MjEwODE3MjM5MX0.oeZWOaNd6p3wZBZQQu3QWjRHlrkxV_BFQRNSN-6YntE";

const SESSION_KEY = "rejson_community_session_v1";

export type CommunitySession = {
  token: string;
  username: string;
  is_owner?: boolean;
};

export async function rpc<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const raw = await response.text();
  let result: unknown = null;
  try {
    result = raw ? JSON.parse(raw) : null;
  } catch {
    // The user-facing caller handles a missing/invalid response.
  }
  if (!response.ok) {
    const error = new Error(
      typeof result === "object" && result !== null && "message" in result
        ? String((result as { message: unknown }).message)
        : `Supabase RPC failed (${response.status})`,
    );
    Object.assign(error, { status: response.status });
    throw error;
  }
  return result as T;
}

export function readCommunitySession(): CommunitySession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CommunitySession>;
    if (typeof parsed.token !== "string" || parsed.token.length < 16 || typeof parsed.username !== "string") return null;
    return { token: parsed.token, username: parsed.username, is_owner: parsed.is_owner === true };
  } catch {
    return null;
  }
}

export function writeCommunitySession(session: CommunitySession | null): void {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Session persistence is unavailable in private/restricted browsing modes.
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("rj:session-change"));
}
