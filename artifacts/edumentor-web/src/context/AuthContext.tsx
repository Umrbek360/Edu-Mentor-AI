import React, { createContext, useContext, useEffect, useState } from "react";
import { User, useGetMe } from "@workspace/api-client-react";

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Requirement: Use useGetMe hook
  const { data: meData } = useGetMe({ 
    query: { 
      enabled: !!token, 
      queryKey: ['/api/auth/me']
    } 
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("edu_user");
    const storedToken = localStorage.getItem("edu_token");
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch (e) {
        localStorage.removeItem("edu_user");
        localStorage.removeItem("edu_token");
      }
    }
  }, []);

  // Update user if /me returns new data
  useEffect(() => {
    if (meData && token) {
      setUser(meData);
      localStorage.setItem("edu_user", JSON.stringify(meData));
    }
  }, [meData, token]);

  const login = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem("edu_user", JSON.stringify(newUser));
    localStorage.setItem("edu_token", newToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("edu_user");
    localStorage.removeItem("edu_token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
