// Autenticação mock. Qualquer e-mail válido com senha preenchida libera o acesso.
// Alguns e-mails conhecidos recebem um nome próprio para o perfil.
const conhecidos = {
  "admin@admin.com": "Administrador",
  "ricardo@infnet.edu.br": "Ricardo Sinhoratti"
};

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lança erro com mensagem amigável quando a entrada é inválida.
export function autenticar(email, senha) {
  const e = (email || "").trim().toLowerCase();
  if (!e || !senha) throw new Error("Informe e-mail e senha.");
  if (!REGEX_EMAIL.test(e)) throw new Error("E-mail inválido.");

  const nome = conhecidos[e] || e.split("@")[0];
  return { email: e, nome };
}
