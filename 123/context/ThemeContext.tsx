import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    text: string;
    textSecondary: string;
    border: string;
    card: string;
    gradientStart: string;
    gradientEnd: string;
    accent: string;
    shadow: string;
  };
}

const lightColors = {
  background: '#fafafa',
  surface: '#ffffff',
  primary: '#f59e0b',
  secondary: '#fbbf24',
  text: '#1f2937',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  card: '#ffffff',
  gradientStart: '#fffbeb',
  gradientEnd: '#fef3c7',
  accent: '#d97706',
  shadow: 'rgba(245, 158, 11, 0.15)',
};

const darkColors = {
  background: '#0a0a0a',
  surface: '#171717',
  primary: '#fbbf24',
  secondary: '#f59e0b',
  text: '#f9fafb',
  textSecondary: '#9ca3af',
  border: '#262626',
  card: '#171717',
  gradientStart: '#1c1917',
  gradientEnd: '#0c0a09',
  accent: '#f59e0b',
  shadow: 'rgba(251, 191, 36, 0.2)',
};

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
  colors: lightColors,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDark(savedTheme === 'dark');
      } else {
        setIsDark(systemColorScheme === 'dark');
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    } finally {
      setIsLoaded(true);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    try {
      await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  if (!isLoaded) {
    return null;
  }

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);