// Catálogo fixo no código (R15, RN6, RN9, RN11). Mantido pelo time técnico.

export type CodigoLinha = 'rende_cobre_muito' | 'fosco_sempre_limpo' | 'toque_fosco_completo';

/** E1 LinhaTinta. */
export interface LinhaTinta {
  codigo: CodigoLinha;
  nome: string;
  /** m² por litro, por demão (RN9). */
  rendimento: number;
  /** Preço do galão de 3,6 L, em centavos (RN11). */
  precoGalaoCentavos: number;
}

/** As três linhas, na ordem da tela (RN6). */
export const CATALOGO: readonly LinhaTinta[] = Object.freeze([
  { codigo: 'rende_cobre_muito', nome: 'Rende & Cobre Muito', rendimento: 12, precoGalaoCentavos: 15990 },
  { codigo: 'fosco_sempre_limpo', nome: 'Fosco Sempre Limpo', rendimento: 10, precoGalaoCentavos: 18990 },
  { codigo: 'toque_fosco_completo', nome: 'Toque Fosco Completo', rendimento: 9, precoGalaoCentavos: 21990 },
]);

export type Demaos = 1 | 2 | 3;

/** Demãos oferecidas: só 1, 2 ou 3 (RN7). */
export const DEMAOS: readonly Demaos[] = Object.freeze([1, 2, 3] as Demaos[]);

/** Volume do galão em mililitros (3,6 L). */
export const VOLUME_GALAO_ML = 3600;

export function linhaPorCodigo(codigo: CodigoLinha): LinhaTinta {
  const linha = CATALOGO.find((l) => l.codigo === codigo);
  if (!linha) throw new Error(`Linha de tinta desconhecida: ${codigo}`);
  return linha;
}

export function ehDemaos(n: number): n is Demaos {
  return (DEMAOS as readonly number[]).includes(n);
}
