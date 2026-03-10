import React, { createContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from '../constants/theme';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const scheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(scheme === 'dark');
    const [theme, setTheme] = useState(scheme === 'dark' ? darkTheme : lightTheme);

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const storedTheme = await AsyncStorage.getItem('themeMode');
            if (storedTheme !== null) {
                const isDark = storedTheme === 'dark';
                setIsDarkMode(isDark);
                setTheme(isDark ? darkTheme : lightTheme);
            } else {
                // Fallback to system preference if no stored preference
                setIsDarkMode(scheme === 'dark');
                setTheme(scheme === 'dark' ? darkTheme : lightTheme);
            }
        } catch (error) {
            console.error("Failed to load theme preference", error);
        }
    };

    const toggleTheme = async () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        setTheme(newMode ? darkTheme : lightTheme);
        try {
            await AsyncStorage.setItem('themeMode', newMode ? 'dark' : 'light');
        } catch (error) {
            console.error("Failed to save theme preference", error);
        }
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
