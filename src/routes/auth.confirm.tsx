import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MailCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta } from "@/components/site/SiteShell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth/confirm")({
  head: () => meta("Confirm your email", "Verify your BITKERN AI account securely."),
  component: ConfirmSignupEmail,
});

function ConfirmSignupEmail() {
  const navigate = useNavigate();
  const [tokenHash, setTokenHash] = useState("");
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token_hash") || "";
    const type = url.searchParams.get("type");
    const providerError =
      url.searchParams.get("error_description") || url.searchParams.get("error");

    if (providerError) {
      setMessage("This confirmation link could not be used. Please request a new email.");
    } else if (!token || type !== "email") {
      setMessage("This confirmation link is incomplete or has expired. Please request a new email.");
    } else {
      // Keep the one-time token in memory only. Do not verify on page load:
      // email security scanners may open links automatically.
      setTokenHash(token);
    }

    setChecking(false);
    window.history.replaceState({}, document.title, url.pathname);
  }, []);

  async function confirmEmail() {
    if (!tokenHash || busy) return;

    setBusy(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: "email",
      });

      if (error || !data.session) {
        setTokenHash("");
        setMessage(
          "This confirmation link is invalid or has expired. Please return to BITKERN and request a new confirmation email.",
        );
        return;
      }

      setTokenHash("");
      setMessage("Your email is confirmed. Opening your BITKERN account…");
      await navigate({ to: "/console", replace: true });
    } catch {
      setTokenHash("");
      setMessage(
        "We couldn't verify your email right now. Please try again or request a new confirmation email.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (checking) {
    return (
      <section className="mx-auto max-w-md px-6 py-24">
        <p className="text-sm text-muted-foreground">Preparing your confirmation…</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-md px-6 py-24">
      <div className="space-y-6 rounded-lg border bg-card p-6 md:p-9">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <MailCheck className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold tracking-wide text-foreground">BITKERN AI</p>
            <p className="text-xs text-muted-foreground">Secure account confirmation</p>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Confirm your email</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Confirm that this email address belongs to you to finish creating your BITKERN account.
          </p>
        </div>

        {tokenHash ? (
          <div className="space-y-4">
            <Button className="h-11 w-full" disabled={busy} onClick={confirmEmail}>
              {busy ? "Verifying…" : "Confirm my account"}
            </Button>
            <p className="text-xs text-muted-foreground">
              This button completes verification. Simply opening this page will not use your confirmation link.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p role="status" className="text-sm text-muted-foreground">
              {message || "This confirmation link cannot be used. Please request a new email."}
            </p>
            <Link
              to="/register"
              className="inline-flex h-11 w-full items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Return to registration
            </Link>
          </div>
        )}

        {message && tokenHash && (
          <p role="status" className="text-sm text-muted-foreground">{message}</p>
        )}

        <div className="flex items-center gap-2 border-t pt-5 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          Your confirmation is handled securely by BITKERN.
        </div>
      </div>
    </section>
  );
}
