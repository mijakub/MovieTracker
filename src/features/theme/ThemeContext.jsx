import { createContext, useReducer, use } from "react";

const ThemeContext = createContext(null);

function themeReducer(state, action) {
    switch (action.type) {
        case 'TOGGLE':
            return { ...state, mode: state.mode === 'dark' ? 'light' : 'dark' }
    }
}

export function ThemeProvider({ children }) {
    const [state, dispatch] = useReducer(themeReducer, { mode: 'dark' });
    return (
        <ThemeContext value={{ state, dispatch }}>
            {children}
        </ThemeContext>
    )
}
export function useTheme() {
    const ctx = use(ThemeContext);
    if (!ctx) throw new Error('useTheme musi być użyty w ThemeProvider');
    return ctx;
}