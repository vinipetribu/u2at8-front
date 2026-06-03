const initialErrors = {};

function MeioPagamentoForm({
  formData,
  onChange,
  onSubmit,
  onClear,
  onBack,
  submitLabel,
  title,
  readOnly = false,
  errors = initialErrors,
}) {
  return (
    <section className="section-stack">
      <div>
        <h2>{title}</h2>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <label className="field">
          <span>Nome</span>
          <input
            name="nome"
            type="text"
            value={formData.nome}
            onChange={onChange}
            readOnly={readOnly}
            disabled={readOnly}
            placeholder="Ex.: Cartão corporativo"
          />
          {errors.nome ? <small className="field-error">{errors.nome}</small> : null}
        </label>

        <label className="field">
          <span>Valor máximo</span>
          <input
            name="valorMaximo"
            type="number"
            min="0"
            step="0.01"
            value={formData.valorMaximo}
            onChange={onChange}
            readOnly={readOnly}
            disabled={readOnly}
            placeholder="0,00"
          />
          {errors.valorMaximo ? <small className="field-error">{errors.valorMaximo}</small> : null}
        </label>

        <label className="field">
          <span>Tipo</span>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={onChange}
            disabled={readOnly}
          >
            <option value="">Selecione</option>
            <option value="ELETRONICO">Eletrônico</option>
            <option value="FISICO">Físico</option>
          </select>
          {errors.tipo ? <small className="field-error">{errors.tipo}</small> : null}
        </label>

        <div className="button-row">
          {!readOnly ? (
            <>
              <button className="secondary-button" type="button" onClick={onClear}>
                Limpar
              </button>
              <button className="primary-button" type="submit">
                {submitLabel}
              </button>
            </>
          ) : null}
          <button className="ghost-button" type="button" onClick={onBack}>
            Voltar
          </button>
        </div>
      </form>
    </section>
  );
}

export default MeioPagamentoForm;
