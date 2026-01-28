import { createContext, useContext, useState, ReactNode } from "react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

type Role = "admin" | "user";

type User = {
  username: string;
  role: Role;
};

type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  signup: (username: string, password: string, role: Role) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const login = async (username: string, password: string) => {
    // Mock login logic
    if (username === "admin" && password === "admin123") {
      setUser({ username, role: "admin" });
      setLocation("/dashboard");
      toast({
        title: "Welcome back Admin",
        description: "You have successfully logged in.",
      });
    } else if (username === "user" && password === "user123") {
      setUser({ username, role: "user" });
      setLocation("/dashboard");
      toast({
        title: "Welcome back",
        description: "You have successfully logged in.",
      });
    } else {
        // Check "registered" users from local session/storage if we wanted to be fancy, 
        // but for now let's stick to hardcoded + session mock
        const storedUsers = JSON.parse(localStorage.getItem("buburay_users") || "[]");
        const found = storedUsers.find((u: any) => u.username === username && u.password === password);
        
        if (found) {
            setUser({ username: found.username, role: found.role });
            setLocation("/dashboard");
            toast({
                title: "Welcome back",
                description: "You have successfully logged in.",
            });
            return;
        }

      toast({
        variant: "destructive",
        title: "Invalid credentials",
        description: "Please check your username and password.",
      });
      throw new Error("Invalid credentials");
    }
  };

  const signup = async (username: string, password: string, role: Role) => {
    // Mock signup logic
    const storedUsers = JSON.parse(localStorage.getItem("buburay_users") || "[]");
    
    if (storedUsers.find((u: any) => u.username === username)) {
        toast({
            variant: "destructive",
            title: "Username taken",
            description: "Please choose a different username.",
        });
        throw new Error("Username taken");
    }

    storedUsers.push({ username, password, role });
    localStorage.setItem("buburay_users", JSON.stringify(storedUsers));
    
    toast({
        title: "Account created",
        description: "You can now log in with your new account.",
    });
    setLocation("/");
  };

  const logout = () => {
    setUser(null);
    setLocation("/");
    toast({
      title: "Logged out",
      description: "See you next time.",
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}