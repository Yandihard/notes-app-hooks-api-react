import { useState, useCallback, useEffect } from "react";
import { ThemeProvider } from "./ThemeContext";
import { LocaleProvider } from "./LocaleContext";

const ThemeProviderWrapper = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const newTheme = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeProvider value={{ theme, toggleTheme }}>
      {children}
    </ThemeProvider>
  );
}

const LocaleProviderWrapper = ({ children }) => {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem("locale") || "id";
  });

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const newLocale = prev === "id" ? "en" : "id";
      localStorage.setItem("locale", newLocale);
      return newLocale;
    });
  }, []);

  return (
    <LocaleProvider value={{ locale, toggleLocale }}>
      {children}
    </LocaleProvider>
  );
}


export { ThemeProviderWrapper, LocaleProviderWrapper };
