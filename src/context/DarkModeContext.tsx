/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';

interface DarkModeContextType {
  isDark: boolean;
  toggleDarkMode: (enabled?: boolean) => void;
}

export const DarkModeContext = createContext<DarkModeContextType | undefined>(
  undefined,
);

export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};

interface DarkModeProviderProps {
  children: ReactNode;
}

export const DarkModeProvider: React.FC<DarkModeProviderProps> = ({
  children,
}) => {
  const [isDark, setIsDark] = useState(false);
  const isInitialized = useRef(false); // Add a ref to track initialization

  useEffect(() => {
    // Skip if already initialized
    if (isInitialized.current) return;
    isInitialized.current = true;

    // Check for saved theme preference or system preference
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      try {
        const preferences = JSON.parse(savedPreferences);
        const darkModeEnabled = preferences.darkMode || false;

        // Apply to DOM first, then update state
        if (darkModeEnabled) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }

        // Update state after DOM changes
        setIsDark(darkModeEnabled);
      } catch (error) {
        console.error('Error parsing saved preferences:', error);
        checkSystemPreference();
      }
    } else {
      checkSystemPreference();
    }

    function checkSystemPreference() {
      // Check system preference as fallback
      const systemPrefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)',
      ).matches;

      if (systemPrefersDark) {
        document.documentElement.classList.add('dark');
        setIsDark(true);
      }
    }
  }, []); // Empty dependency array means this runs once on mount

  const toggleDarkMode = (enabled?: boolean) => {
    const newDarkMode = enabled !== undefined ? enabled : !isDark;

    // Update DOM first
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Then update state
    setIsDark(newDarkMode);

    // Save to localStorage
    try {
      const savedPreferences = localStorage.getItem('userPreferences');
      const preferences = savedPreferences ? JSON.parse(savedPreferences) : {};

      const updatedPreferences = {
        ...preferences,
        darkMode: newDarkMode,
      };

      localStorage.setItem(
        'userPreferences',
        JSON.stringify(updatedPreferences),
      );
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};
