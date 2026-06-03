import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'school' | 'officer' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  schoolName?: string;
  approved: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegistrationData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

interface RegistrationData {
  schoolName: string;
  email: string;
  phone: string;
  county: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - check against stored users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);

    if (foundUser) {
      if (!foundUser.approved && foundUser.role === 'school') {
        alert('Your account is pending approval from the administrator.');
        return false;
      }

      const userSession: User = {
        id: foundUser.id,
        email: foundUser.email,
        role: foundUser.role,
        schoolName: foundUser.schoolName,
        approved: foundUser.approved,
      };

      setUser(userSession);
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      return true;
    }

    return false;
  };

  const register = async (data: RegistrationData): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user already exists
    if (users.find((u: any) => u.email === data.email)) {
      alert('A user with this email already exists.');
      return false;
    }

    const newUser = {
      id: `user_${Date.now()}`,
      ...data,
      role: 'school',
      approved: false,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Add to pending approvals
    const pendingApprovals = JSON.parse(localStorage.getItem('pendingApprovals') || '[]');
    pendingApprovals.push(newUser);
    localStorage.setItem('pendingApprovals', JSON.stringify(pendingApprovals));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
