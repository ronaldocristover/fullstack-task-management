import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

/**
 * Custom hook for dark mode management
 * Manages dark mode state and applies it to document
 */
export const useDarkMode = (defaultValue = true) => {
  const [darkMode, setDarkMode] = useState(() => {
    return storage.get(STORAGE_KEYS.DARK_MODE, defaultValue);
  });

  /**
   * Toggle dark mode
   */
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newValue = !prev;
      storage.set(STORAGE_KEYS.DARK_MODE, newValue);
      return newValue;
    });
  };

  /**
   * Set dark mode to specific value
   * @param {boolean} value - Dark mode value
   */
  const setDarkModeValue = (value) => {
    setDarkMode(value);
    storage.set(STORAGE_KEYS.DARK_MODE, value);
  };

  // Apply dark mode class to body
  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return {
    darkMode,
    toggleDarkMode,
    setDarkMode: setDarkModeValue,
  };
};

