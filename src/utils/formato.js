// Formata um número como moeda brasileira (ex.: 24.9 -> "R$ 24,90").
export function moeda(valor) {
  return "R$ " + Number(valor).toFixed(2).replace(".", ",");
}
