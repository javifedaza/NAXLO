import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/reset-password")({
  component: ResetPasswordPage,
  head: () => ({ meta: [{ title: "Reset password — NAXLO" }] }),
});

function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash.includes("type=recovery")) setRecoveryMode(true);
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Check your email for the reset link");
  };

  const updatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error("Password must be at least 8 characters");
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated — please sign in");
    window.location.href = "/login";
  };

  if (recoveryMode) {
    return (
      <AuthShell title="Set a new password">
        <form onSubmit={updatePassword} className="space-y-4">
          <Input type="password" required minLength={8} value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="New password"
            className="border-white/15 bg-white/[0.04] text-white" />
          <Button type="submit" disabled={loading}
            className="w-full bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
            {loading ? "Updating…" : "Update password"}
          </Button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Reset password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={<Link to="/login" className="text-[oklch(0.82_0.15_75)] hover:underline">Back to sign in</Link>}
    >
      <form onSubmit={requestReset} className="space-y-4">
        <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="border-white/15 bg-white/[0.04] text-white" />
        <Button type="submit" disabled={loading}
          className="w-full bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
          {loading ? "Sending…" : "Send reset link"}
        </Button>
      </form>
    </AuthShell>
  );
}
