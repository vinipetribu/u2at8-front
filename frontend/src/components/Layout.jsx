import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Front end + backend REST</p>
          <h1>CRUD de Meio de Pagamento</h1>
          <p className="hero-text">
            Projeto com navegação, rotas básicas e integração completa com backend persistido em banco.
          </p>
        </div>
        <NavLink className="hero-link" to="/meios-pagamento">
          Ver consulta geral
        </NavLink>
      </header>
      <main className="content-card">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
