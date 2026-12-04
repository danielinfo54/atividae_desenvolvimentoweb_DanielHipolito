import 'bootstrap/dist/css/bootstrap.min.css';

import Cabecalho from './componentes/Cabecalho';
import CartaoPerfil from './componentes/CartaoPerfil';
import Rodape from './componentes/Rodape';

function App() {
  return (
    <>
      <Cabecalho />

      <main>
        <CartaoPerfil />
      </main>

      <Rodape />
    </>
  );
}

export default App;