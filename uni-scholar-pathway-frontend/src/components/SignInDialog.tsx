
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

interface SignInDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSignIn: (email: string, password: string) => void;
  onSignUp?: () => void;
}

const SignInDialog = ({ isOpen, onOpenChange, onSignIn, onSignUp }: SignInDialogProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let errorMessage = "Invalid email or password";
        try {
          const data = await response.json();
          if (data?.error) errorMessage = data.error;
        } catch {}
        toast({ title: "Login failed", description: errorMessage, variant: "destructive" });
        return;
      }

      const data = await response.json();

      // Persist simple user session
      localStorage.setItem("user", JSON.stringify(data));
      onSignIn(email, password);
      setEmail("");
      setPassword("");
      toast({
        title: "Sign in successful",
        description: `Welcome back, ${data.name || data.email}!`,
      });
      onOpenChange(false);
    } catch (err) {
      toast({
        title: "Network error",
        description: "Could not reach the server at http://localhost:3000",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = () => {
    onOpenChange(false);
    navigate("/admin/login");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Sign In</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <DialogFooter className="flex-col gap-2">
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </DialogFooter>
        </form>
        <div className="space-y-2">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or</span>
            </div>
          </div>
          <div className="grid gap-2">
            {onSignUp && (
              <Button variant="outline" onClick={onSignUp} className="w-full">
                Create Account
              </Button>
            )}
            <Button variant="outline" onClick={handleAdminLogin} className="w-full">
              Admin Login
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SignInDialog;
