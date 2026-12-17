"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { readCommunitySession, rpc, writeCommunitySession, type CommunitySession } from "@/lib/supabase";
import { saveStatus } from "@/lib/client";

type UsernameStatus = { name: string; valid?: boolean; taken?: boolean };

export default function AccountControl() {
  const [session, setSession] = useState<CommunitySession | null>(null);
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [nameStatus, setNameStatus] = useState<UsernameStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const refresh = () => setSession(readCommunitySession());
    refresh();
    window.addEventListener("rj:session-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("rj:session-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    const name = username.trim();
    if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{2,23}$/.test(name)) return;
    let active = true;
    const timer = window.setTimeout(() => {
      rpc<UsernameStatus>("community_username_status", { p_username: name })
        .then((result) => {
          if (active) setNameStatus({ ...result, name });
        })
        .catch(() => {
          if (active) setError("Nie udało się sprawdzić nazwy. Sprawdź połączenie i spróbuj ponownie.");
        });
    }, 350);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [username]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), textarea:not([disabled])',
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    };
  }, [open]);

  function openDialog() {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setError("");
    setOpen(true);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (nameStatus?.name !== username.trim() || !nameStatus.valid || busy || !password) return;
    const isLogin = nameStatus.taken === true;
    if (!isLogin && Array.from(password).length < 10) {
      setError("Nowe hasło musi mieć co najmniej 10 znaków.");
      return;
    }
    if (new TextEncoder().encode(password).length > 72) {
      setError("Hasło jest za długie.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const args: Record<string, unknown> = { p_username: username.trim(), p_pin: password };
      let data: Partial<CommunitySession>;
      if (isLogin) {
        data = await rpc<Partial<CommunitySession>>("community_login", args);
      } else {
        let fp = "";
        try {
          fp = localStorage.getItem("rejson_device_id_v1") || crypto.randomUUID();
          localStorage.setItem("rejson_device_id_v1", fp);
        } catch {
          fp = `fp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
        }
        data = await rpc<Partial<CommunitySession>>("community_register", { ...args, p_fp: fp });
      }
      if (typeof data.token !== "string" || typeof data.username !== "string") {
        throw new Error("Serwer nie zwrócił poprawnej sesji.");
      }
      writeCommunitySession({ token: data.token, username: data.username, is_owner: data.is_owner === true });
      setSession(readCommunitySession() ?? { token: data.token, username: data.username });
      setPassword("");
      setOpen(false);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Nie udało się zalogować.";
      setError(message.includes("Invalid") || message.includes("invalid") ? "Nieprawidłowa nazwa lub hasło." : message);
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    if (saveStatus().pending && !window.confirm("Niektóre wyniki oczekują na synchronizację. Pozostaną na tym urządzeniu do ponownego zalogowania na to samo konto. Wylogować?")) return;
    writeCommunitySession(null);
    setSession(null);
  }

  const nameIsValid = nameStatus?.name === username.trim() && nameStatus.valid === true;
  const checkingName = /^[A-Za-z0-9][A-Za-z0-9_.-]{2,23}$/.test(username.trim()) && nameStatus?.name !== username.trim();
  const canSubmit = Boolean(nameIsValid && password && !checkingName && !busy);

  return (
    <>
      {session ? (
        <div className="flex items-center gap-2">
          <span className="chip hidden sm:inline-flex" title="Postępy są zapisywane na koncie RejHub">
            <UserRound size={14} /> {session.username}
          </span>
          <button type="button" className="icon-btn" onClick={signOut} aria-label="Wyloguj" title="Wyloguj">
            <LogOut size={18} />
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary !px-3 !py-2" onClick={openDialog} aria-label="Zaloguj">
          <LogIn size={17} /> <span className="hidden sm:inline">Zaloguj</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-4" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <section ref={dialogRef} className="card my-auto w-full max-w-md p-5 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="account-title">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="chip mb-2"><UserRound size={14} /> konto RejHub</div>
                <h2 id="account-title" className="hand text-3xl font-black">Twoje postępy, wszędzie.</h2>
                <p className="muted mt-2 text-sm font-semibold">Użyj tej samej nazwy i hasła co na rejhub.vercel.app. Wyniki gościa pozostają w tej przeglądarce i nie są automatycznie przenoszone na konto. Zaliczenia PHP i podstaw informatyki synchronizują się z kontem. Starsze lokalne zaliczenia możesz dodać do konta po zalogowaniu.</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Zamknij">×</button>
            </div>
            <form className="grid gap-4" onSubmit={submit}>
              <label className="grid gap-1 text-sm font-bold">
                Nazwa konta
                <input className="w-full rounded-xl border-2 bg-transparent px-3 py-3 outline-none" style={{ borderColor: "var(--line)" }} value={username} onChange={(event) => { setUsername(event.target.value); setError(""); }} autoComplete="username" autoFocus maxLength={24} />
              </label>
              <div className="muted -mt-3 text-xs font-semibold" aria-live="polite">
                {checkingName ? "Sprawdzam nazwę…" : nameStatus?.name === username.trim() && nameStatus.taken ? "Konto istnieje — wpisz dotychczasowe hasło." : nameStatus?.name === username.trim() && nameStatus.valid ? "Nazwa wolna — nowe konto wymaga hasła min. 10 znaków." : "3–24 znaki: litery, cyfry, _ . -"}
              </div>
              <label className="grid gap-1 text-sm font-bold">
                Hasło{ nameStatus?.name === username.trim() && nameStatus.taken ? "" : " (lub dotychczasowy PIN)" }
                <input className="w-full rounded-xl border-2 bg-transparent px-3 py-3 outline-none" style={{ borderColor: "var(--line)" }} type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} autoComplete={nameStatus?.taken ? "current-password" : "new-password"} maxLength={72} />
              </label>
              {error && <p className="rounded-xl p-3 text-sm font-bold" style={{ color: "var(--bad)", background: "var(--card2)" }} role="alert">{error}</p>}
              <button className="btn btn-primary w-full" type="submit" disabled={!canSubmit}>
                {busy ? "Łączenie…" : nameStatus?.taken ? "Zaloguj i synchronizuj" : "Utwórz konto RejHub"}
              </button>
              <p className="muted text-center text-xs font-semibold">Logowanie korzysta z istniejącego konta RejHub. Hasło nie jest zapisywane w tej aplikacji.</p>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
