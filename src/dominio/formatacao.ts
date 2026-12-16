// Números em formato brasileiro (RN16) e concordância de número (ADR9).

function agruparMilhar(inteiro: number): string {
  return String(inteiro).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Valor inteiro escalado (ex.: centésimos) para texto com vírgula decimal e `casas` casas. */
export function formatarDecimal(valorEscalado: number, casas: number): string {
  const escala = 10 ** casas;
  const negativo = valorEscalado < 0;
  const abs = Math.abs(valorEscalado);
  const inteiro = Math.floor(abs / escala);
  const fracao = String(abs % escala).padStart(casas, '0');
  return `${negativo ? '−' : ''}${agruparMilhar(inteiro)}${casas > 0 ? `,${fracao}` : ''}`;
}

/** Área em cm² exatos para m² com 2 casas, arredondada meio para cima (ADR3). */
export function formatarArea(areaCm2: number): string {
  const centesimosM2 = Math.floor((2 * areaCm2 + 100) / 200);
  return `${formatarDecimal(centesimosM2, 2)} m²`;
}

/** Litros com 3 casas a partir de mililitros (RN16). */
export function formatarLitros(ml: number): string {
  return `${formatarDecimal(ml, 3)} L`;
}

/** R$ com 2 casas a partir de centavos (RN16). */
export function formatarReais(centavos: number): string {
  return `R$ ${formatarDecimal(centavos, 2)}`;
}

/** Medida em centímetros para metros com 2 casas: 1400 → "14,00 m". */
export function formatarMetros(cm: number): string {
  return `${formatarDecimal(cm, 2)} m`;
}

/** Concordância: 1 galão, 2 galões; 1 demão, 2 demãos (ADR9). */
export function quantidade(n: number, singular: string, plural: string): string {
  return `${n} ${n === 1 ? singular : plural}`;
}

export const palavraGaloes = (n: number) => (n === 1 ? 'galão' : 'galões');
export const textoGaloes = (n: number) => quantidade(n, 'galão', 'galões');
export const textoDemaos = (n: number) => quantidade(n, 'demão', 'demãos');
