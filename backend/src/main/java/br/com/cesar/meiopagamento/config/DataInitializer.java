package br.com.cesar.meiopagamento.config;

import br.com.cesar.meiopagamento.model.MeioPagamento;
import br.com.cesar.meiopagamento.model.TipoMeioPagamento;
import br.com.cesar.meiopagamento.repository.MeioPagamentoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedDatabase(MeioPagamentoRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }

            repository.save(criar("Cartão de Crédito", "5000.00", TipoMeioPagamento.ELETRONICO));
            repository.save(criar("Pix", "10000.00", TipoMeioPagamento.ELETRONICO));
            repository.save(criar("Dinheiro", "1500.00", TipoMeioPagamento.FISICO));
        };
    }

    private MeioPagamento criar(String nome, String valorMaximo, TipoMeioPagamento tipo) {
        MeioPagamento meioPagamento = new MeioPagamento();
        meioPagamento.setNome(nome);
        meioPagamento.setValorMaximo(new BigDecimal(valorMaximo));
        meioPagamento.setTipo(tipo);
        return meioPagamento;
    }
}
