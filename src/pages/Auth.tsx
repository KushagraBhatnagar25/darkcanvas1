
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { Mail, Lock, AlertCircle } from "lucide-react";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "reset">("login");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigate("/admin");
      }
    };
    
    checkSession();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      if (data.user) {
        toast.success("Login successful!");
        navigate("/admin");
      }
    } catch (error: any) {
      setError(error.message || "An error occurred during login");
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });

      if (error) throw error;

      toast.success("Password reset email sent! Check your inbox.");
      setMode("login");
    } catch (error: any) {
      setError(error.message || "An error occurred during password reset");
      toast.error("Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <Helmet>
        <title>Admin Login | Napps.in</title>
        <meta name="description" content="Login to the admin dashboard of Napps.in" />
      </Helmet>

      <Card className="w-full max-w-md bg-dark-100 border-olive/20">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center text-olive">
            Admin Dashboard
          </CardTitle>
          <CardDescription className="text-center text-olive-light">
            {mode === "login" ? "Enter your credentials to sign in" : "Reset your password"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={mode === "login" ? handleLogin : handleResetPassword}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-olive-light" htmlFor="email">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-olive" />
                  <Input
                    id="email"
                    placeholder="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 bg-dark-200 border-olive/20 text-white"
                  />
                </div>
              </div>

              {mode === "login" && (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-olive-light" htmlFor="password">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setMode("reset")}
                      className="text-xs text-olive hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-olive" />
                    <Input
                      id="password"
                      placeholder="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 bg-dark-200 border-olive/20 text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            <Button
              type="submit"
              className="w-full mt-6 bg-olive hover:bg-olive-dark text-dark font-medium"
              disabled={loading}
            >
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Send Reset Link"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center">
          {mode === "reset" && (
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-sm text-olive hover:underline"
            >
              Back to login
            </button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default Auth;
