package br.com.cesar.meiopagamento.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "meio_pagamento")
@SequenceGenerator(
        name = "meio_pagamento_seq",
        sequenceName = "meio_pagamento_seq",
        allocationSize = 1
)
public class MeioPagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "meio_pagamento_seq")
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(name = "valor_maximo", nullable = false, precision = 12, scale = 2)
    private BigDecimal valorMaximo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoMeioPagamento tipo;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public BigDecimal getValorMaximo() {
        return valorMaximo;
    }

    public void setValorMaximo(BigDecimal valorMaximo) {
        this.valorMaximo = valorMaximo;
    }

    public TipoMeioPagamento getTipo() {
        return tipo;
    }

    public void setTipo(TipoMeioPagamento tipo) {
        this.tipo = tipo;
    }
}
