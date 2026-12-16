import '@fontsource/work-sans/300.css';
import '@fontsource/work-sans/400.css';
import '@fontsource/work-sans/500.css';
import '@fontsource/work-sans/600.css';
import '@fontsource/work-sans/700.css';
import './estilos/base.css';
import './estilos/cartao.css';
import { CartaoMedidas } from './componentes/CartaoMedidas';
import { useEstadoCalculadora } from './estado/useEstadoCalculadora';

/** TelaCalculadora: a única tela (RN1, ADR2). */
export default function App() {
  const { estado, mudarMedida, escolherLinha, escolherDemaos, limpar } = useEstadoCalculadora();
  return (
    <main className="conteudo">
      <div className="colunas">
        <CartaoMedidas
          estado={estado}
          onMedida={mudarMedida}
          onLinha={escolherLinha}
          onDemaos={escolherDemaos}
          onLimpar={limpar}
        />
      </div>
    </main>
  );
}
