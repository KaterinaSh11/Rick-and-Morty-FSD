import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  email: string;
};

interface AuthContextType {
  isAuth: boolean;
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch (error) {
    console.error("Invalid JSON in localStorage:", error);
    return null;
  }
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated") === "true";
    const storedUser = safeParse<User>(localStorage.getItem("user"));

    if (storedAuth && !storedUser) {
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("user");
      return;
    }

    if (storedAuth && storedUser) {
      setIsAuth(true);
      setUser(storedUser);
    }
  }, []);

  const login = (email: string) => {
    const newUser: User = { email };

    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("user", JSON.stringify(newUser));

    setIsAuth(true);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");

    setIsAuth(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuth, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
