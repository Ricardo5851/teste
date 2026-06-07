import { DefaultTheme, DarkTheme } from "@react-navigation/native";

// Tokens de cor para os dois temas. As telas e componentes leem daqui via useTheme.
export const cores = {
  claro: {
    fundo: "#f7f4ef",
    superficie: "#ffffff",
    cartao: "#ffffff",
    texto: "#1f1b16",
    textoFraco: "#7a7065",
    primaria: "#e2562b",
    primariaTexto: "#ffffff",
    borda: "#e7e0d6",
    sucesso: "#2f8f5b",
    erro: "#c23b22"
  },
  escuro: {
    fundo: "#16130f",
    superficie: "#211d18",
    cartao: "#211d18",
    texto: "#f3ede4",
    textoFraco: "#a99f92",
    primaria: "#f06a3c",
    primariaTexto: "#1a1410",
    borda: "#332c24",
    sucesso: "#4cae7e",
    erro: "#e0654b"
  }
};

// Tema do react-navigation derivado dos tokens, preservando fontes/base.
export function navTheme(modo) {
  const base = modo === "escuro" ? DarkTheme : DefaultTheme;
  const c = cores[modo];
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: c.primaria,
      background: c.fundo,
      card: c.superficie,
      text: c.texto,
      border: c.borda,
      notification: c.primaria
    }
  };
}
