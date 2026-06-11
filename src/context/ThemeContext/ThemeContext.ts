import { createContext, useContext } from "react";

export interface ThemeContextValues {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValues>({
  isDark: false,
  toggleTheme: () => {},
});

export const useThemeContext = () => {
  return useContext(ThemeContext);
};
