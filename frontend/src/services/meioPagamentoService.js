const API_URL = 'http://localhost:8080/api/meios-pagamento';

async function request(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = 'Não foi possível concluir a operação.';
    try {
      const errorBody = await response.json();
      errorMessage = errorBody.mensagem ?? errorMessage;
      if (errorBody.erros) {
        const firstError = Object.values(errorBody.erros)[0];
        errorMessage = firstError ?? errorMessage;
      }
    } catch (error) {
      errorMessage = response.statusText || errorMessage;
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function listarMeiosPagamento() {
  return request();
}

export function buscarMeioPagamento(id) {
  return request(`/${id}`);
}

export function incluirMeioPagamento(payload) {
  return request('', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function alterarMeioPagamento(id, payload) {
  return request(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function excluirMeioPagamento(id) {
  return request(`/${id}`, {
    method: 'DELETE',
  });
}
