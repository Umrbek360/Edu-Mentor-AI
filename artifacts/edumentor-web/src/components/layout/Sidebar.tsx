import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/components/theme-provider";
import { 
  LayoutDashboard, 
  Users, 
  CheckCircle, 
  Calendar, 
  MessageSquare, 
  Settings,
  CreditCard,
  Building2,
  BarChart,
  LogOut,
  Moon,
  Sun,
  GraduationCap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const TEACHER_LINKS = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/students", label: "O'quvchilar", icon: Users },
  { href: "/teacher/grade", label: "AI Tekshiruv", icon: CheckCircle },
  { href: "#", label: "Dars Rejasi", icon: Calendar },
  { href: "#", label: "Xabarlar", icon: MessageSquare },
  { href: "#", label: "Sozlamalar", icon: Settings },
];

const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Foydalanuvchilar", icon: Users },
  { href: "/admin/analytics", label: "Analitika", icon: BarChart },
  { href: "#", label: "Maktablar", icon: Building2 },
  { href: "#", label: "To'lovlar", icon: CreditCard },
  { href: "#", label: "Sozlamalar", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const links = user?.role === "admin" ? ADMIN_LINKS : TEACHER_LINKS;
  const roleLabel = user?.role === "admin" ? "Administrator" : "O'qituvchi";

  return (
    <div className="w-64 h-screen glass-card rounded-none border-r border-y-0 border-l-0 flex flex-col z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-display font-bold text-lg leading-tight">EduMentor AI</h2>
          <p className="text-xs text-muted-foreground">{roleLabel} Portali</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-3">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          return (
            <Link 
              key={link.label} 
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
              data-testid={`nav-${link.label.toLowerCase()}`}
            >
              <Icon className="h-5 w-5" />
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5 space-y-4">
        <div className="flex items-center gap-3 px-2">
          <div className="h-10 w-10 bg-secondary/20 rounded-full flex items-center justify-center border border-secondary/30">
            <span className="font-bold text-secondary">{user?.name?.charAt(0) || "U"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="glass" 
            size="icon" 
            className="flex-1"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            data-testid="btn-theme-toggle"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button 
            variant="glass" 
            className="flex-1 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={logout}
            data-testid="btn-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Chiqish
          </Button>
        </div>
      </div>
    </div>
  );
}
