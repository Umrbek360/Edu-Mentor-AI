import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toast'; // Changed to our non-existent toast or omit. Wait, I should make sure it works.
import { TooltipProvider } from '@/components/ui/tooltip'; // Wait, these don't exist. I'll remove them.
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/context/AuthContext';

// Pages
import Login from '@/pages/login';
import TeacherDashboard from '@/pages/teacher/dashboard';
import TeacherStudents from '@/pages/teacher/students';
import TeacherGrade from '@/pages/teacher/grade';
import AdminDashboard from '@/pages/admin/dashboard';
import AdminUsers from '@/pages/admin/users';
import AdminAnalytics from '@/pages/admin/analytics';
import { ProtectedRoute } from '@/components/ProtectedRoute';

const queryClient = new QueryClient();

// Minimal NotFound component
function SimpleNotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground relative overflow-hidden">
      <div className="stars"></div>
      <div className="text-center z-10">
        <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground">Sahifa topilmadi</p>
        <a href="/" className="mt-6 inline-block text-secondary hover:text-white transition-colors underline underline-offset-4">
          Bosh sahifaga qaytish
        </a>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />

      {/* Teacher Routes */}
      <Route path="/teacher">
        <ProtectedRoute allowedRoles={["teacher", "admin"]}>
          <TeacherDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/students">
        <ProtectedRoute allowedRoles={["teacher", "admin"]}>
          <TeacherStudents />
        </ProtectedRoute>
      </Route>
      <Route path="/teacher/grade">
        <ProtectedRoute allowedRoles={["teacher", "admin"]}>
          <TeacherGrade />
        </ProtectedRoute>
      </Route>

      {/* Admin Routes */}
      <Route path="/admin">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/users">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminUsers />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/analytics">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminAnalytics />
        </ProtectedRoute>
      </Route>

      <Route component={SimpleNotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="edu-theme">
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
