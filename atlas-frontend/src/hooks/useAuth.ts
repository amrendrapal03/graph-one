"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  imageUrl: string | null;
  role: string;
  plan: string;
}

interface AuthResponse {
  data?: {
    user?: User;
  };
}

interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  authenticated: boolean;
  logout: () => void;
}

const API_URL =
  "https://graph-one-api.vcscorecard.workers.dev/api/v1/auth/me";

const LOGOUT_URL =
  "https://graph-one-api.vcscorecard.workers.dev/api/v1/auth/logout";

const TOKEN_KEY = "sessionToken";

function readToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function removeToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // localStorage unavailable — silent
  }
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const loggedOutRef = useRef(false);

  useEffect(() => {
    const token = readToken();

    if (!token) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            removeToken();
          }
          return;
        }

        const json: AuthResponse = await res.json().catch(() => ({}));
        const me = json.data?.user ?? null;

        if (cancelled || loggedOutRef.current) return;

        if (me) {
          setUser(me);
        } else {
          removeToken();
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Auth check failed (network error):", err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const logout = useCallback(() => {
    loggedOutRef.current = true;
    const token = readToken();
    if (token) {
      fetch(LOGOUT_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    removeToken();
    setUser(null);
  }, []);

  return {
    user,
    loading,
    authenticated: user !== null,
    logout,
  };
}
