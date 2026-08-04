import { ReactNode, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

export function AppLayout({ children, requireRole }: { children: ReactNode, requireRole?: "teacher" | "admin" }) {
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
      return;
    }
    if (requireRole && user?.role !== requireRole) {
      setLocation("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, requireRole, user?.role]);

  // Render nothing while redirecting
  if (!isAuthenticated) return null;
  if (requireRole && user?.role !== requireRole) return null;

  return (
    <div className="flex min-h-screen w-full bg-background relative overflow-hidden">
      {/* Background stars */}
      <div className="stars"></div>
      
      {/* Glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Sidebar />
      <main className="flex-1 overflow-y-auto relative z-10 p-8">
        {children}
      </main>
    </div>
  );
}
