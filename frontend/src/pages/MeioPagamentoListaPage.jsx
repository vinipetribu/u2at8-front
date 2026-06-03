import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingMessage from '../components/LoadingMessage';
import { excluirMeioPagamento, listarMeiosPagamento } from '../services/meioPagamentoService';
import { formatCurrency, formatTipo } from '../utils/formUtils';

function MeioPagamentoListaPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const data = await listarMeiosPagamento();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id, nome) {
    const confirmed = window.confirm(`Confirma a exclusão de "${nome}"?`);
    if (!confirmed) {
      return;
    }

    try {
      await excluirMeioPagamento(id);
      setFeedback('Registro excluído com sucesso.');
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="section-stack">
      <div className="title-row">
        <div>
          <p className="eyebrow">Consulta geral</p>
          <h2>Meios de pagamento cadastrados</h2>
        </div>
      </div>

      {loading ? <LoadingMessage text="Carregando meios de pagamento..." /> : null}
      <ErrorMessage message={error} />
      {feedback ? <p className="status-message success-message">{feedback}</p> : null}

      {!loading ? (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Valor máximo</th>
                  <th>Tipo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.length ? (
                  items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.nome}</td>
                      <td>{formatCurrency(item.valorMaximo)}</td>
                      <td>{formatTipo(item.tipo)}</td>
                      <td>
                        <div className="icon-actions">
                          <button
                            type="button"
                            className="icon-button"
                            title="Consultar"
                            onClick={() => navigate(`/meios-pagamento/${item.id}`)}
                          >
                            👁
                          </button>
                          <button
                            type="button"
                            className="icon-button"
                            title="Excluir"
                            onClick={() => handleDelete(item.id, item.nome)}
                          >
                            🗑
                          </button>
                          <button
                            type="button"
                            className="icon-button"
                            title="Alterar"
                            onClick={() => navigate(`/meios-pagamento/${item.id}/editar`)}
                          >
                            ✏️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">Nenhum meio de pagamento encontrado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="button-row">
            <Link className="primary-button link-button" to="/meios-pagamento/novo">
              Incluir
            </Link>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default MeioPagamentoListaPage;
