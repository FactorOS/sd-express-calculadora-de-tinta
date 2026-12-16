import '@fontsource/work-sans/300.css';
import '@fontsource/work-sans/400.css';
import '@fontsource/work-sans/500.css';
import '@fontsource/work-sans/600.css';
import '@fontsource/work-sans/700.css';
import './estilos/base.css';
import './estilos/cabecalho.css';
import './estilos/cartao.css';
import './estilos/painel.css';
import { AberturaPagina, Cabecalho } from './componentes/Cabecalho';
import { CartaoMedidas } from './componentes/CartaoMedidas';
import { PainelResultado } from './componentes/PainelResultado';
import { CATALOGO } from './dominio/catalogo';
import { calcular } from './dominio/calculo';
import { useEstadoCalculadora } from './estado/useEstadoCalculadora';

/** TelaCalculadora: a única tela (RN1, ADR2). O resultado é derivado no render, sem botão de calcular (RN15). */
export default function App() {
  const { estado, mudarMedida, escolherLinha, escolherDemaos, limpar } = useEstadoCalculadora();
  const resultado = calcular(estado, CATALOGO);
  return (
    <>
      <Cabecalho />
      <main className="conteudo">
        <AberturaPagina />
        <div className="colunas">
          <CartaoMedidas
            estado={estado}
            onMedida={mudarMedida}
            onLinha={escolherLinha}
            onDemaos={escolherDemaos}
            onLimpar={limpar}
          />
          <PainelResultado resultado={resultado} />
        </div>
      </main>
    </>
  );
}
