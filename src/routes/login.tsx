import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Sign in — NAXLO Client Portal" }] }),
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      if (s) navigate({ to: "/portal", replace: true });
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/portal", replace: true });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
    navigate({ to: "/portal", replace: true });
  };

  return (
    <AuthShell
      title="Client Portal"
      subtitle="Sign in to access your tickets and support."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="text-[oklch(0.82_0.15_75)] hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-white/75">Email</label>
          <Input
            type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm text-white/75">Password</label>
            <Link to="/reset-password" className="text-xs text-white/50 hover:text-white">
              Forgot?
            </Link>
          </div>
          <Input
            type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white"
          />
        </div>
        <Button
          type="submit" disabled={loading}
          className="w-full bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]"
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
}
