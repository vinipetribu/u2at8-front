package br.com.cesar.meiopagamento.service;

import br.com.cesar.meiopagamento.dto.MeioPagamentoRequest;
import br.com.cesar.meiopagamento.dto.MeioPagamentoResponse;
import br.com.cesar.meiopagamento.exception.RecursoNaoEncontradoException;
import br.com.cesar.meiopagamento.model.MeioPagamento;
import br.com.cesar.meiopagamento.repository.MeioPagamentoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MeioPagamentoService {

    private final MeioPagamentoRepository repository;

    public MeioPagamentoService(MeioPagamentoRepository repository) {
        this.repository = repository;
    }

    public List<MeioPagamentoResponse> listarTodos() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public MeioPagamentoResponse buscarPorId(Long id) {
        return toResponse(obterEntidade(id));
    }

    public MeioPagamentoResponse incluir(MeioPagamentoRequest request) {
        MeioPagamento meioPagamento = new MeioPagamento();
        preencherEntidade(meioPagamento, request);
        return toResponse(repository.save(meioPagamento));
    }

    public MeioPagamentoResponse alterar(Long id, MeioPagamentoRequest request) {
        MeioPagamento meioPagamento = obterEntidade(id);
        preencherEntidade(meioPagamento, request);
        return toResponse(repository.save(meioPagamento));
    }

    public void excluir(Long id) {
        MeioPagamento meioPagamento = obterEntidade(id);
        repository.delete(meioPagamento);
    }

    private MeioPagamento obterEntidade(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Meio de pagamento não encontrado."));
    }

    private void preencherEntidade(MeioPagamento entidade, MeioPagamentoRequest request) {
        entidade.setNome(request.nome());
        entidade.setValorMaximo(request.valorMaximo());
        entidade.setTipo(request.tipo());
    }

    private MeioPagamentoResponse toResponse(MeioPagamento entidade) {
        return new MeioPagamentoResponse(
                entidade.getId(),
                entidade.getNome(),
                entidade.getValorMaximo(),
                entidade.getTipo()
        );
    }
}
