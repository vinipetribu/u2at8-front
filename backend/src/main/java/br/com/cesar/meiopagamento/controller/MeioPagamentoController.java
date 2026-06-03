package br.com.cesar.meiopagamento.controller;

import br.com.cesar.meiopagamento.dto.MeioPagamentoRequest;
import br.com.cesar.meiopagamento.dto.MeioPagamentoResponse;
import br.com.cesar.meiopagamento.service.MeioPagamentoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/meios-pagamento")
@CrossOrigin(origins = "http://localhost:5173")
public class MeioPagamentoController {

    private final MeioPagamentoService service;

    public MeioPagamentoController(MeioPagamentoService service) {
        this.service = service;
    }

    @GetMapping
    public List<MeioPagamentoResponse> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public MeioPagamentoResponse buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MeioPagamentoResponse incluir(@Valid @RequestBody MeioPagamentoRequest request) {
        return service.incluir(request);
    }

    @PutMapping("/{id}")
    public MeioPagamentoResponse alterar(@PathVariable Long id, @Valid @RequestBody MeioPagamentoRequest request) {
        return service.alterar(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
