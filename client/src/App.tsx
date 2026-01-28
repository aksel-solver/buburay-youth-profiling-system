import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Dashboard from "@/pages/dashboard";
import YouthList from "@/pages/youth-list";
import YouthForm from "@/pages/youth-form";
import YouthDetails from "@/pages/youth-details";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/signup" component={Signup} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
      <ProtectedRoute path="/youth" component={YouthList} />
      <ProtectedRoute path="/youth/new" component={YouthForm} />
      <ProtectedRoute path="/youth/:id" component={YouthDetails} />
      <ProtectedRoute path="/youth/:id/edit" component={YouthForm} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <AuthProvider>
            <TooltipProvider>
                <Toaster />
                <Router />
            </TooltipProvider>
        </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;