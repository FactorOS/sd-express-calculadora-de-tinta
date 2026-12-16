// Cálculo em aritmética inteira (RN8 a RN14; ADR3, ADR6).
import { type CodigoLinha, type Demaos, type LinhaTinta, CATALOGO, VOLUME_GALAO_ML } from './catalogo';
import { paraCentimetros } from './medidas';

/** E2 EntradaCalculo: os seis textos como estão nos campos, a linha e as demãos. */
export interface EntradaCalculo {
  comprimentoParedes: string;
  alturaParedes: string;
  larguraPorta: string;
  alturaPorta: string;
  larguraJanela: string;
  alturaJanela: string;
  linha: CodigoLinha;
  demaos: Demaos;
}

export type SituacaoResultado = 'com_resultado' | 'sem_paredes' | 'aberturas_excedem';

export const MENSAGEM_SEM_PAREDES = 'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const MENSAGEM_ABERTURAS_EXCEDEM = 'A porta e a janela somam mais que as paredes. Revise as medidas.';

/** Valores exatos (inteiros) e os já arredondados para exibição. */
export interface ValoresResultado {
  comprimentoParedesCm: number;
  alturaParedesCm: number;
  areaParedesCm2: number;
  areaAberturasCm2: number;
  areaPintarCm2: number;
  /** Tinta necessária em mililitros, arredondada meio para cima só para exibir. */
  litrosMlExibicao: number;
  galoes: number;
  custoCentavos: number;
  /** Sobra em mililitros, arredondada meio para cima só para exibir. */
  sobraMlExibicao: number;
  linha: LinhaTinta;
  demaos: Demaos;
}

/** E3 ResultadoCalculo. */
export type ResultadoCalculo =
  | { situacao: 'sem_paredes'; mensagem: string }
  | { situacao: 'aberturas_excedem'; mensagem: string }
  | ({ situacao: 'com_resultado' } & ValoresResultado);

/** Divisão inteira com arredondamento meio para cima (numerador e denominador positivos). */
export function dividirArredondando(numerador: number, denominador: number): number {
  return Math.floor((2 * numerador + denominador) / (2 * denominador));
}

/** Divisão inteira arredondada para cima (teto). */
export function dividirParaCima(numerador: number, denominador: number): number {
  return Math.floor((numerador + denominador - 1) / denominador);
}

/** RN8: áreas em cm². */
export function calcularAreas(e: EntradaCalculo) {
  const comprimento = paraCentimetros(e.comprimentoParedes);
  const altura = paraCentimetros(e.alturaParedes);
  const areaParedesCm2 = comprimento * altura;
  const areaAberturasCm2 =
    paraCentimetros(e.larguraPorta) * paraCentimetros(e.alturaPorta) +
    paraCentimetros(e.larguraJanela) * paraCentimetros(e.alturaJanela);
  return {
    comprimentoParedesCm: comprimento,
    alturaParedesCm: altura,
    areaParedesCm2,
    areaAberturasCm2,
    areaPintarCm2: areaParedesCm2 - areaAberturasCm2,
  };
}

/** RN10: galões = menor inteiro n com n × 3,6 L ≥ área × demãos ÷ rendimento (exato). */
export function calcularGaloes(areaPintarCm2: number, demaos: number, rendimento: number): number {
  // litros = cm² × d ÷ (10 000 × r) ≤ 3,6 n  ⇔  cm² × d ≤ 36 000 × r × n
  return dividirParaCima(areaPintarCm2 * demaos, 36_000 * rendimento);
}

/** RN9: tinta necessária em mL, arredondada meio para cima (exibição, ADR3). */
export function calcularLitrosMl(areaPintarCm2: number, demaos: number, rendimento: number): number {
  return dividirArredondando(areaPintarCm2 * demaos, rendimento * 10);
}

/** RN12: sobra em mL = galões × 3600 − tinta exata, arredondada só ao exibir. */
export function calcularSobraMl(galoes: number, areaPintarCm2: number, demaos: number, rendimento: number): number {
  // (n × 3600 × 10r − cm² × d) ÷ 10r
  const denominador = rendimento * 10;
  return dividirArredondando(galoes * VOLUME_GALAO_ML * denominador - areaPintarCm2 * demaos, denominador);
}

/** RN11: custo em centavos = galões × preço do galão. */
export function calcularCustoCentavos(galoes: number, precoGalaoCentavos: number): number {
  return galoes * precoGalaoCentavos;
}

/** Junta RN8 a RN14; RN13 tem precedência sobre RN14. */
export function calcular(e: EntradaCalculo, catalogo: readonly LinhaTinta[] = CATALOGO): ResultadoCalculo {
  const areas = calcularAreas(e);
  if (areas.comprimentoParedesCm === 0 || areas.alturaParedesCm === 0) {
    return { situacao: 'sem_paredes', mensagem: MENSAGEM_SEM_PAREDES };
  }
  if (areas.areaAberturasCm2 >= areas.areaParedesCm2) {
    return { situacao: 'aberturas_excedem', mensagem: MENSAGEM_ABERTURAS_EXCEDEM };
  }
  const linha = catalogo.find((l) => l.codigo === e.linha);
  if (!linha) throw new Error(`Linha de tinta desconhecida: ${e.linha}`);
  const galoes = calcularGaloes(areas.areaPintarCm2, e.demaos, linha.rendimento);
  return {
    situacao: 'com_resultado',
    ...areas,
    litrosMlExibicao: calcularLitrosMl(areas.areaPintarCm2, e.demaos, linha.rendimento),
    galoes,
    custoCentavos: calcularCustoCentavos(galoes, linha.precoGalaoCentavos),
    sobraMlExibicao: calcularSobraMl(galoes, areas.areaPintarCm2, e.demaos, linha.rendimento),
    linha,
    demaos: e.demaos,
  };
}
