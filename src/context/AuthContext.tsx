import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type UserRole = 'donor' | 'receiver' | 'admin';

interface AuthContextType {
  user: any | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // 1. Port-based role enforcement (Port 3031=Donor, 3032=Receiver, 3033=Admin)
    const port = window.location.port;
    let defaultRole: UserRole | null = null;

    if (port === '3031') defaultRole = 'donor';
    else if (port === '3032') defaultRole = 'receiver';
    else if (port === '3033') defaultRole = 'admin';

    if (defaultRole) {
      const defaultEmail = defaultRole === 'admin'
        ? 'vvce25cse0500@vvce.ac.in'
        : (defaultRole === 'receiver' ? 'rishithsgowda22@gmail.com' : 'rishithsgowda13@gmail.com');

      localStorage.setItem('as_user', defaultEmail);
      localStorage.setItem('as_role', defaultRole);
      setUser({ email: defaultEmail });
      setRole(defaultRole);
      setIsAuthenticated(true);
      return;
    }

    // 2. Standard saved login session
    const savedUser = localStorage.getItem('as_user');
    const savedRole = localStorage.getItem('as_role') as UserRole;

    if (savedUser && savedRole) {
      setUser({ email: savedUser });
      setRole(savedRole);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (email: string, userRole: UserRole) => {
    localStorage.setItem('as_user', email);
    localStorage.setItem('as_role', userRole);
    setUser({ email });
    setRole(userRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('as_user');
    localStorage.removeItem('as_role');
    setUser(null);
    setRole(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, role, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
