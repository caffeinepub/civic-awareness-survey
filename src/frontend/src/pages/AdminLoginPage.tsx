import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";
import { Leaf, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const ADMIN_EMAIL = "civic.sense.your.opinion@gmail.com";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 400));
    if (email.trim().toLowerCase() === ADMIN_EMAIL) {
      localStorage.setItem("adminEmail", ADMIN_EMAIL);
      navigate({ to: "/admin/dashboard" });
    } else {
      setError(
        "Access denied. Make sure you're using the correct admin email.",
      );
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card
          className="shadow-card border-border"
          data-ocid="admin_login.card"
        >
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Leaf className="w-7 h-7 text-primary" />
            </div>
            <CardTitle className="font-display text-2xl font-bold text-foreground">
              Admin Login
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Enter your admin email address to access the dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="email"
                placeholder="Admin email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-ocid="admin_login.input"
                className="rounded-lg"
                required
              />
              {error && (
                <p
                  className="text-sm text-destructive"
                  data-ocid="admin_login.error_state"
                >
                  {error}
                </p>
              )}
              <Button
                type="submit"
                disabled={isLoading || !email}
                className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3"
                data-ocid="admin_login.submit_button"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
