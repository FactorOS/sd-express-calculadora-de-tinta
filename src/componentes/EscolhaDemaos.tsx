import { DEMAOS, type Demaos } from '../dominio/catalogo';

interface Props {
  escolhida: Demaos;
  onEscolher: (demaos: Demaos) => void;
}

/** Só 1, 2 ou 3 demãos (RN7). */
export function EscolhaDemaos({ escolhida, onEscolher }: Props) {
  return (
    <div className="escolha escolha--demaos">
      <span className="escolha__rotulo" id="rotulo-demaos">
        Demãos
      </span>
      <div className="escolha__opcoes" role="group" aria-labelledby="rotulo-demaos">
        {DEMAOS.map((n) => {
          const ativa = n === escolhida;
          return (
            <button
              key={n}
              type="button"
              className={`pilula pilula--demao${ativa ? ' pilula--escolhida' : ''}`}
              aria-pressed={ativa}
              onClick={() => onEscolher(n)}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}
