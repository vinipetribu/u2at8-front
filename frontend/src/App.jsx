import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import MeioPagamentoCadastroPage from './pages/MeioPagamentoCadastroPage';
import MeioPagamentoDetalhePage from './pages/MeioPagamentoDetalhePage';
import MeioPagamentoEdicaoPage from './pages/MeioPagamentoEdicaoPage';
import MeioPagamentoListaPage from './pages/MeioPagamentoListaPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/meios-pagamento" replace />} />
        <Route path="/meios-pagamento" element={<MeioPagamentoListaPage />} />
        <Route path="/meios-pagamento/novo" element={<MeioPagamentoCadastroPage />} />
        <Route path="/meios-pagamento/:id" element={<MeioPagamentoDetalhePage />} />
        <Route path="/meios-pagamento/:id/editar" element={<MeioPagamentoEdicaoPage />} />
      </Route>
    </Routes>
  );
}

export default App;
