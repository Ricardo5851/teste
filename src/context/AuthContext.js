import { createContext, useContext, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { autenticar } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Estado do usuário logado mantido em memória (mock).
  const [usuario, setUsuario] = useState(null);

  const valor = useMemo(
    () => ({
      usuario,
      entrar: (email, senha) => {
        const u = autenticar(email, senha); // lança erro quando inválido
        setUsuario(u);
        return u;
      },
      sair: () => setUsuario(null)
    }),
    [usuario]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node };

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  return ctx;
}
