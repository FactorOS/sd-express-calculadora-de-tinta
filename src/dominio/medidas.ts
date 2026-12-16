// Filtro e conversão dos campos de medida (RN2, RN3; ADR4, ADR5, ADR6).

/** Dígitos e no máximo uma vírgula; até 2 dígitos inteiros (≤ 99) e até 2 casas (RN2, RN3). */
export const PADRAO_MEDIDA = /^\d{0,2}(,\d{0,2})?$/;

/**
 * Diz se o texto que resultaria da mudança pode ficar no campo.
 * Recusa letra, ponto, espaço, sinal, segunda vírgula, terceira casa decimal
 * e qualquer valor acima de 99,99.
 */
export function aceitaTextoMedida(texto: string): boolean {
  return PADRAO_MEDIDA.test(texto);
}

/**
 * Converte um texto aceito pelo filtro em centímetros inteiros.
 * Texto sem dígito ("" ou ",") vale 0 (ADR4). "12," = 1200; ",5" = 50; "1,5" = 150; "99,99" = 9999.
 */
export function paraCentimetros(texto: string): number {
  if (!aceitaTextoMedida(texto)) {
    throw new Error(`Texto de medida fora do filtro: ${JSON.stringify(texto)}`);
  }
  const [inteira = '', decimal = ''] = texto.split(',');
  const parteInteira = inteira === '' ? 0 : Number.parseInt(inteira, 10);
  const parteDecimal = decimal === '' ? 0 : Number.parseInt(decimal.padEnd(2, '0'), 10);
  return parteInteira * 100 + parteDecimal;
}
