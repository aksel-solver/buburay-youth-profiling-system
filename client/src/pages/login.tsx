import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";
import loginHero from "@/assets/login-hero.png";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password);
    } catch (error) {
      // Error handled in useAuth
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col bg-primary/5 p-10 justify-between relative overflow-hidden">
        <div className="z-10">
          <h1 className="text-3xl font-bold text-primary font-heading">Buburay</h1>
          <p className="text-muted-foreground mt-2 text-lg">Youth Profiling System</p>
        </div>
        
        <div className="relative z-10 flex flex-col gap-6 max-w-md">
          <h2 className="text-4xl font-heading font-bold text-foreground leading-tight">
            Empowering Communities Through Data
          </h2>
          <p className="text-lg text-muted-foreground">
            Manage youth profiles, track skills, and generate insights to build better programs for your barangay.
          </p>
        </div>

        {/* Decorative circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        
        <div className="z-10 mt-10 flex justify-center">
            <img 
                src={loginHero} 
                alt="Community Illustration" 
                className="max-w-full h-auto drop-shadow-2xl rounded-2xl border border-white/20"
                style={{ maxHeight: '400px' }}
            />
        </div>
      </div>

      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md space-y-8">
            <div className="lg:hidden text-center mb-8">
                 <h1 className="text-3xl font-bold text-primary font-heading">Buburay</h1>
                 <p className="text-muted-foreground">Youth Profiling System</p>
            </div>

          <Card className="border-none shadow-xl bg-card">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
              <CardDescription>
                Enter your credentials to access the dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input 
                    id="username" 
                    placeholder="admin" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required 
                    className="h-11"
                    data-testid="input-username"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11"
                    data-testid="input-password"
                  />
                </div>
                <Button 
                    type="submit" 
                    className="w-full h-11 text-base font-medium" 
                    disabled={loading}
                    data-testid="button-login"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>
                
                <div className="text-center text-sm text-muted-foreground mt-4 space-y-2">
                    <p>Demo Credentials: admin / admin123</p>
                    <p>Don't have an account? <Link href="/signup" className="text-primary hover:underline">Sign up</Link></p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}