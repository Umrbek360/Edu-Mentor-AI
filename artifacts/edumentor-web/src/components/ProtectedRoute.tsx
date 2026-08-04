import { useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    // Redirect to login on next tick to avoid render-during-render
    setTimeout(() => setLocation("/"), 0);
    return null;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    setTimeout(() => setLocation(user.role === "admin" ? "/admin" : "/teacher"), 0);
    return null;
  }

  return <>{children}</>;
}
