import React, { createContext, useEffect, useState } from 'react';

export const ThemeContext = createContext();

const availableThemes = ['dark', 'light'];

export const ThemeProvider = ({ children }) => {

    const [theme, setTheme] = useState(
        () => localStorage.getItem('theme') || 'light'
    );

    useEffect(() => {
        // Add class to <html> instead of <body>
        document.documentElement.classList.remove(...availableThemes);
        document.documentElement.classList.add(theme);

        localStorage.setItem('theme', theme);
    }, [theme]);

    const changeTheme = () => {
        const currentIndex = availableThemes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % availableThemes.length;
        setTheme(availableThemes[nextIndex]);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, changeTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
