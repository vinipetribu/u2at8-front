package br.com.cesar.meiopagamento.dto;

import br.com.cesar.meiopagamento.model.TipoMeioPagamento;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record MeioPagamentoRequest(
        @NotBlank(message = "Nome é obrigatório")
        String nome,

        @NotNull(message = "Valor máximo é obrigatório")
        @DecimalMin(value = "0.01", message = "Valor máximo deve ser maior que zero")
        BigDecimal valorMaximo,

        @NotNull(message = "Tipo é obrigatório")
        TipoMeioPagamento tipo
) {
}
