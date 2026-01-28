import { useAuth } from "@/hooks/use-auth";
import { Redirect, Route } from "wouter";
import { ComponentType } from "react";

export function ProtectedRoute({
  component: Component,
  path,
}: {
  component: ComponentType<any>;
  path: string;
}) {
  const { user } = useAuth();

  return (
    <Route path={path}>
      {(params) =>
        user ? <Component {...params} /> : <Redirect to="/" />
      }
    </Route>
  );
}