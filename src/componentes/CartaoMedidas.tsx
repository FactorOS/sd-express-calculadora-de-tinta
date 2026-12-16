import type { CodigoLinha, Demaos } from '../dominio/catalogo';
import type { CampoMedidaNome, EstadoCalculadora } from '../estado/useEstadoCalculadora';
import { BotaoLimpar } from './BotaoLimpar';
import { CampoMedida } from './CampoMedida';
import { EscolhaDemaos } from './EscolhaDemaos';
import { EscolhaLinha } from './EscolhaLinha';

interface Props {
  estado: EstadoCalculadora;
  onMedida: (campo: CampoMedidaNome, texto: string) => void;
  onLinha: (linha: CodigoLinha) => void;
  onDemaos: (demaos: Demaos) => void;
  onLimpar: () => void;
}

interface Grupo {
  titulo: string;
  campos: [CampoMedidaNome, string, string?][];
}

/** Um cômodo, uma porta e uma janela, sem como acrescentar outros (RN1). */
const GRUPOS: Grupo[] = [
  {
    titulo: 'Paredes',
    campos: [
      ['comprimentoParedes', 'Comprimento total das paredes', '0,00'],
      ['alturaParedes', 'Altura das paredes', '0,00'],
    ],
  },
  {
    titulo: 'Porta',
    campos: [
      ['larguraPorta', 'Largura da porta'],
      ['alturaPorta', 'Altura da porta'],
    ],
  },
  {
    titulo: 'Janela',
    campos: [
      ['larguraJanela', 'Largura da janela'],
      ['alturaJanela', 'Altura da janela'],
    ],
  },
];

export function CartaoMedidas({ estado, onMedida, onLinha, onDemaos, onLimpar }: Props) {
  return (
    <section className="cartao" aria-labelledby="titulo-medidas">
      <h2 className="cartao__titulo" id="titulo-medidas">
        Medidas do cômodo
      </h2>
      <EscolhaLinha escolhida={estado.linha} onEscolher={onLinha} />
      <EscolhaDemaos escolhida={estado.demaos} onEscolher={onDemaos} />
      {GRUPOS.map((grupo) => (
        <fieldset className="grupo" key={grupo.titulo}>
          <legend className="grupo__titulo">{grupo.titulo}</legend>
          <div className="grupo__campos">
            {grupo.campos.map(([nome, rotulo, ajuda]) => (
              <CampoMedida
                key={nome}
                id={nome}
                rotulo={rotulo}
                ajuda={ajuda}
                valor={estado[nome]}
                onMudar={(texto) => onMedida(nome, texto)}
              />
            ))}
          </div>
        </fieldset>
      ))}
      <BotaoLimpar onLimpar={onLimpar} />
    </section>
  );
}
