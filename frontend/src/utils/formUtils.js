export const emptyForm = {
  nome: '',
  valorMaximo: '',
  tipo: '',
};

export function toFormData(meioPagamento) {
  return {
    nome: meioPagamento.nome ?? '',
    valorMaximo: meioPagamento.valorMaximo ?? '',
    tipo: meioPagamento.tipo ?? '',
  };
}

export function toPayload(formData) {
  return {
    nome: formData.nome.trim(),
    valorMaximo: Number(formData.valorMaximo),
    tipo: formData.tipo,
  };
}

export function validateForm(formData) {
  const errors = {};

  if (!formData.nome.trim()) {
    errors.nome = 'Informe o nome.';
  }

  if (formData.valorMaximo === '' || Number(formData.valorMaximo) <= 0) {
    errors.valorMaximo = 'Informe um valor máximo maior que zero.';
  }

  if (!formData.tipo) {
    errors.tipo = 'Selecione o tipo.';
  }

  return errors;
}

export function formatCurrency(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatTipo(value) {
  return value === 'ELETRONICO' ? 'Eletrônico' : 'Físico';
}
