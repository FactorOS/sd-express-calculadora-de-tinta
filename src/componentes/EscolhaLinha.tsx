import { CATALOGO, type CodigoLinha } from '../dominio/catalogo';

interface Props {
  escolhida: CodigoLinha;
  onEscolher: (linha: CodigoLinha) => void;
}

/** As três linhas do catálogo, uma escolhida por vez (RN6). */
export function EscolhaLinha({ escolhida, onEscolher }: Props) {
  return (
    <div className="escolha">
      <span className="escolha__rotulo" id="rotulo-linha">
        Linha de tinta
      </span>
      <div className="escolha__opcoes" role="group" aria-labelledby="rotulo-linha">
        {CATALOGO.map((linha) => {
          const ativa = linha.codigo === escolhida;
          return (
            <button
              key={linha.codigo}
              type="button"
              className={`pilula${ativa ? ' pilula--escolhida' : ''}`}
              aria-pressed={ativa}
              onClick={() => onEscolher(linha.codigo)}
            >
              {linha.nome}
            </button>
          );
        })}
      </div>
    </div>
  );
}
