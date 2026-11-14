import React, { createContext, useContext, useState } from 'react';
import { lightColors, darkColors, electricColors } from '../theme/colors';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    // Mode options: 'light' | 'dark' | 'electric'
    const [themeMode, setThemeMode] = useState('light');

    const colors =
        themeMode === 'dark'
            ? darkColors
            : themeMode === 'electric'
            ? electricColors
            : lightColors;

    const isDark = themeMode === 'dark' || themeMode === 'electric';

    const toggleTheme = () => {
        if (themeMode === 'light') setThemeMode('dark');
        else if (themeMode === 'dark') setThemeMode('electric');
        else setThemeMode('light');
    };

    return (
        <ThemeContext.Provider
            value={{
                themeMode,
                setThemeMode,
                toggleTheme,
                isDark,
                colors,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        // Fallback gracefully if used outside provider
        return {
            themeMode: 'light',
            setThemeMode: () => {},
            toggleTheme: () => {},
            isDark: false,
            colors: lightColors,
        };
    }
    return context;
}

