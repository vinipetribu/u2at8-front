import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingMessage from '../components/LoadingMessage';
import MeioPagamentoForm from '../components/MeioPagamentoForm';
import { buscarMeioPagamento } from '../services/meioPagamentoService';
import { toFormData } from '../utils/formUtils';

function MeioPagamentoDetalhePage() {
  const [formData, setFormData] = useState({ nome: '', valorMaximo: '', tipo: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const data = await buscarMeioPagamento(id);
        setFormData(toFormData(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  if (loading) {
    return <LoadingMessage text="Carregando registro..." />;
  }

  return (
    <>
      <ErrorMessage message={error} />
      {!error ? (
        <MeioPagamentoForm
          formData={formData}
          onChange={() => {}}
          onSubmit={(event) => event.preventDefault()}
          onBack={() => navigate('/meios-pagamento')}
          submitLabel=""
          title="Consulta de meio de pagamento"
          readOnly
        />
      ) : null}
    </>
  );
}

export default MeioPagamentoDetalhePage;
