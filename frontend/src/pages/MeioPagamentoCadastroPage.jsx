import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import MeioPagamentoForm from '../components/MeioPagamentoForm';
import { incluirMeioPagamento } from '../services/meioPagamentoService';
import { emptyForm, toPayload, validateForm } from '../utils/formUtils';

function MeioPagamentoCadastroPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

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
      await incluirMeioPagamento(toPayload(formData));
      navigate('/meios-pagamento');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <ErrorMessage message={error} />
      <MeioPagamentoForm
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onClear={handleClear}
        onBack={() => navigate('/meios-pagamento')}
        submitLabel="Incluir"
        title="Incluir meio de pagamento"
        errors={errors}
      />
    </>
  );
}

export default MeioPagamentoCadastroPage;
