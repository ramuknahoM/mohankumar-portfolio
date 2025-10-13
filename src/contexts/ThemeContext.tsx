import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'tech-minimalist' | 'developer-dark' | 'professional-light' | 'code-studio';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('tech-minimalist');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
    
    // Remove all theme classes and add the current one
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
    
    if (theme === 'developer-dark') {
      document.documentElement.setAttribute('data-theme', 'developer-dark');
    } else if (theme === 'professional-light') {
      document.documentElement.setAttribute('data-theme', 'professional-light');
    } else if (theme === 'code-studio') {
      document.documentElement.setAttribute('data-theme', 'code-studio');
    } else if (theme === 'tech-minimalist') {
      // Default theme, no special attributes needed
      document.documentElement.classList.add('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
