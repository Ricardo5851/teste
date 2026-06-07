import { createContext, useContext, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { cores, navTheme } from "../theme/temas";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [modo, setModo] = useState("claro");

  const valor = useMemo(
    () => ({
      modo,
      tema: cores[modo],
      navegacao: navTheme(modo),
      alternar: () => setModo((m) => (m === "claro" ? "escuro" : "claro"))
    }),
    [modo]
  );

  return <ThemeContext.Provider value={valor}>{children}</ThemeContext.Provider>;
}

ThemeProvider.propTypes = { children: PropTypes.node };

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme deve ser usado dentro de ThemeProvider.");
  return ctx;
}
