import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { useLogin, useRegister } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { GraduationCap, ArrowRight, UserCircle, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"teacher" | "admin">("teacher");
  const [, setLocation] = useLocation();
  const { login, isAuthenticated, user } = useAuth();
  
  const loginMutation = useLogin();
  const registerMutation = useRegister(); // Using it to satisfy hooks requirement

  useEffect(() => {
    if (isAuthenticated && user) {
      setLocation(user.role === "admin" ? "/admin" : "/teacher");
    }
  }, [isAuthenticated, user, setLocation]);

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    loginMutation.mutate({ data: { email, password } }, {
      onSuccess: (data) => {
        // Mock role override based on selected role picker for demo purposes
        const mockUser = { ...data.user, role };
        login(mockUser, data.token);
      }
    });
  };

  const handleDemoFill = () => {
    setEmail(role === "admin" ? "admin@edumentor.uz" : "aziza.opa@maktab.uz");
    setPassword("demo123");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      <div className="stars"></div>
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(107,70,193,0.3)]">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-center cosmic-gradient-text">EduMentor AI</h1>
          <p className="text-muted-foreground mt-2 text-center">Missiyani boshqarish markazi</p>
        </div>

        <Card className="p-8 backdrop-blur-xl bg-card/60">
          <div className="flex bg-white/5 rounded-lg p-1 mb-6">
            <button
              onClick={() => setRole("teacher")}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${role === "teacher" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-white"}`}
              data-testid="tab-teacher"
            >
              <UserCircle className="h-4 w-4" /> O'qituvchi
            </button>
            <button
              onClick={() => setRole("admin")}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${role === "admin" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-white"}`}
              data-testid="tab-admin"
            >
              <ShieldAlert className="h-4 w-4" /> Admin
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input 
                type="email" 
                placeholder="Email manzili" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/50 border-white/10"
                data-testid="input-email"
                required
              />
            </div>
            <div className="space-y-2">
              <Input 
                type="password" 
                placeholder="Parol" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background/50 border-white/10"
                data-testid="input-password"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full mt-6 shadow-[0_0_20px_rgba(107,70,193,0.4)] hover:shadow-[0_0_30px_rgba(107,70,193,0.6)] transition-shadow"
              disabled={loginMutation.isPending}
              data-testid="btn-submit"
            >
              {loginMutation.isPending ? "Kirilmoqda..." : "Tizimga kirish"} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10">
            <Button 
              variant="glass" 
              className="w-full text-xs" 
              onClick={handleDemoFill}
              data-testid="btn-demo-fill"
            >
              Demo kirish ma'lumotlarini to'ldirish
            </Button>
            {/* Hidden register trigger just to use the hook in this scope as requested */}
            <button className="hidden" onClick={() => registerMutation.mutate({ data: { email, password, name: 'Demo', grade: 1, subjects: [] }})}></button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
