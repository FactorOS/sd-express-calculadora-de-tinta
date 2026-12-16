import type { ResultadoCalculo } from '../dominio/calculo';
import {
  formatarArea,
  formatarLitros,
  formatarMetros,
  formatarReais,
  palavraGaloes,
  textoDemaos,
  textoGaloes,
} from '../dominio/formatacao';
import { Aviso } from './Aviso';

interface Props {
  resultado: ResultadoCalculo;
}

/** Painel Resultado (T1-S07 com resultado; T1-S13 com aviso). */
export function PainelResultado({ resultado }: Props) {
  return (
    <section className="painel" aria-labelledby="titulo-resultado" data-testid="painel-resultado">
      <h2 className="painel__titulo" id="titulo-resultado">
        Resultado
      </h2>
      {resultado.situacao === 'com_resultado' ? (
        <Valores resultado={resultado} />
      ) : (
        <Aviso mensagem={resultado.mensagem} />
      )}
    </section>
  );
}

function Valores({ resultado: r }: { resultado: Extract<ResultadoCalculo, { situacao: 'com_resultado' }> }) {
  const itens = [
    {
      id: 'area-paredes',
      rotulo: 'Área das paredes',
      sub: `${formatarMetros(r.comprimentoParedesCm)} × ${formatarMetros(r.alturaParedesCm)}`,
      valor: formatarArea(r.areaParedesCm2),
    },
    { id: 'area-aberturas', rotulo: 'Porta e janela', sub: 'descontadas da área', valor: formatarArea(r.areaAberturasCm2) },
    { id: 'area-pintar', rotulo: 'Área a pintar', sub: '', valor: formatarArea(r.areaPintarCm2) },
    {
      id: 'tinta-necessaria',
      rotulo: 'Tinta necessária',
      sub: `${r.linha.rendimento} m² por litro, por demão`,
      valor: formatarLitros(r.litrosMlExibicao),
    },
  ];
  return (
    <div className="painel__valores" data-testid="valores-resultado">
      <p className="destaque" data-testid="destaque-galoes">
        <span className="destaque__numero" data-testid="galoes">
          {r.galoes}
        </span>{' '}
        <span className="destaque__texto">{palavraGaloes(r.galoes)} de 3,6 L</span>
      </p>
      <p className="selecao" data-testid="linha-selecao">
        {r.linha.nome} · {textoDemaos(r.demaos)}
      </p>
      <dl className="itens">
        {itens.map((item) => (
          <div className="item" key={item.id}>
            <dt className="item__rotulos">
              <span className="item__rotulo">{item.rotulo}</span>
              {item.sub && <span className="item__sub">{item.sub}</span>}
            </dt>
            <dd className="item__valor" data-testid={item.id}>
              {item.valor}
            </dd>
          </div>
        ))}
      </dl>
      <div className="custo">
        <span className="custo__rotulo">Custo estimado</span>
        <span className="custo__valor" data-testid="custo">
          {formatarReais(r.custoCentavos)}
        </span>
      </div>
      <p className="custo__detalhe" data-testid="detalhe-custo">
        {textoGaloes(r.galoes)} de {formatarReais(r.linha.precoGalaoCentavos)}. Sobram{' '}
        <span data-testid="sobra">{formatarLitros(r.sobraMlExibicao)}</span>.
      </p>
    </div>
  );
}
