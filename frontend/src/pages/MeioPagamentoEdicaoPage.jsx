import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingMessage from '../components/LoadingMessage';
import MeioPagamentoForm from '../components/MeioPagamentoForm';
import { alterarMeioPagamento, buscarMeioPagamento } from '../services/meioPagamentoService';
import { emptyForm, toFormData, toPayload, validateForm } from '../utils/formUtils';

function MeioPagamentoEdicaoPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const data = await buscarMeioPagamento(id);
        const parsed = toFormData(data);
        setFormData(parsed);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleClear() {
    setFormData(emptyForm);
    setErrors({});
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    try {
      await alterarMeioPagamento(id, toPayload(formData));
      navigate('/meios-pagamento');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <LoadingMessage text="Carregando registro para alteração..." />;
  }

  return (
    <>
      <ErrorMessage message={error} />
      {!error ? (
        <MeioPagamentoForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onClear={handleClear}
          onBack={() => navigate('/meios-pagamento')}
          submitLabel="Alterar"
          title="Alterar meio de pagamento"
          errors={errors}
        />
      ) : null}
    </>
  );
}

export default MeioPagamentoEdicaoPage;
