import React, { createContext, useContext, useState, useEffect } from 'react';

interface EditModeContextType {
  isEditMode: boolean;
  isAuthenticated: boolean;
  authenticate: (password: string) => boolean;
  toggleEditMode: () => void;
  logout: () => void;
}

const EditModeContext = createContext<EditModeContextType | undefined>(undefined);

const ADMIN_PASSWORD = 'portfolio2025'; // In production, use secure authentication

export const EditModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = sessionStorage.getItem('portfolio-auth');
    if (authStatus === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const authenticate = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('portfolio-auth', 'authenticated');
      return true;
    }
    return false;
  };

  const toggleEditMode = () => {
    if (isAuthenticated) {
      setIsEditMode(!isEditMode);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsEditMode(false);
    sessionStorage.removeItem('portfolio-auth');
  };

  return (
    <EditModeContext.Provider value={{ isEditMode, isAuthenticated, authenticate, toggleEditMode, logout }}>
      {children}
    </EditModeContext.Provider>
  );
};

export const useEditMode = () => {
  const context = useContext(EditModeContext);
  if (context === undefined) {
    throw new Error('useEditMode must be used within an EditModeProvider');
  }
  return context;
};
