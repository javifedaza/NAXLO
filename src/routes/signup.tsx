import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({ meta: [{ title: "Create account — NAXLO Client Portal" }] }),
});

function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error("Password must be at least 8 characters");
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/portal`,
        data: { full_name: fullName, company },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Account created");
    navigate({ to: "/portal", replace: true });
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Get access to support, ticketing, and your service history."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-[oklch(0.82_0.15_75)] hover:underline">Sign in</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-white/75">Full name</label>
          <Input required value={fullName} onChange={(e) => setFullName(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <div>
          <label className="text-sm text-white/75">Company</label>
          <Input value={company} onChange={(e) => setCompany(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <div>
          <label className="text-sm text-white/75">Email</label>
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <div>
          <label className="text-sm text-white/75">Password</label>
          <Input type="password" required minLength={8} value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <Button type="submit" disabled={loading}
          className="w-full bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthShell>
  );
}
