import "./App.css";

function App() {
  const nomeSistema = "Sistema de Gerenciamento Acadêmico";
  const anoLetivo = 2026;

  const instituicao = {
    nome: "UNIVEST",
    cidade: "Cuiabá",
  };

  const usuario = {
    nome: "Administrador",
    perfil: "Administrador",
  };

  const sistemaAtivo = true;

  const alunos = [
    {
      id: 1,
      nome: "Ana Souza",
      curso: "ADS",
    },
    {
      id: 2,
      nome: "Carlos Silva",
      curso: "CC",
    },
  ];

  const cursos = [
    {
      id: 1,
      nome: "ADS",
    },
    {
      id: 2,
      nome: "Ciência da Computação",
    },
  ];

  const totalAlunos = alunos.length;
  const totalCursos = cursos.length;
  const totalMatriculas = 3;
  const totalUsuarios = 3;

  return (
    <>
      <header className="cabecalho">
        <div>
          <h1>{nomeSistema}</h1>
          <p>
            Projeto Integrador • {instituicao.nome} — {instituicao.cidade}
          </p>
        </div>

        <div className="cabecalho-info">
          <span>Usuário: {usuario.nome}</span>
          <span
            className={
              sistemaAtivo ? "status status-ativo" : "status status-inativo"
            }
          >
            {sistemaAtivo ? "Sistema ativo" : "Sistema indisponível"}
          </span>
        </div>
      </header>

      <nav className="navegacao">
        <ul className="menu">
          <li>
            <a href="#dashboard">Dashboard</a>
          </li>
          <li>
            <a href="#alunos">Alunos</a>
          </li>
          <li>
            <a href="#cursos">Cursos</a>
          </li>
          <li>
            <a href="#matriculas">Matrículas</a>
          </li>
          <li>
            <a href="#usuarios">Usuários</a>
          </li>
        </ul>
      </nav>

      <main className="app">
        <section id="dashboard" className="painel">
          <div className="cabecalho-secao">
            <div>
              <h2>Dashboard</h2>
              <p>Visão geral dos registros do sistema.</p>
            </div>

            <div className="resumo-ano">
              <p>
                Ano letivo: <strong>{anoLetivo}</strong>
              </p>
              <p>
                Próximo ano: <strong>{anoLetivo + 1}</strong>
              </p>
            </div>
          </div>

          <section className="dashboard-grid">
            <article className="card">
              <h3>Alunos</h3>
              <strong>{totalAlunos}</strong>
              <span className="card-legenda">Alunos cadastrados</span>
            </article>

            <article className="card">
              <h3>Cursos</h3>
              <strong>{totalCursos}</strong>
              <span className="card-legenda">Cursos disponíveis</span>
            </article>

            <article className="card" id="matriculas">
              <h3>Matrículas</h3>
              <strong>{totalMatriculas}</strong>
              <span className="card-legenda">Matrículas registradas</span>
            </article>

            <article className="card" id="usuarios">
              <h3>Usuários</h3>
              <strong>{totalUsuarios}</strong>
              <span className="card-legenda">Perfis no sistema</span>
            </article>
          </section>
        </section>

        <div className="listas-grid">
          <section id="alunos" className="painel">
            <h2>Lista de Alunos</h2>
            <p className="destaque-info">
              Primeiro aluno:{" "}
              <strong>{alunos[0].nome}</strong>
            </p>
            <ul className="lista-registros">
              {alunos.map((aluno) => (
                <li key={aluno.id} className="item-lista">
                  <span>{aluno.nome}</span>
                  <span className="status">{aluno.curso}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="cursos" className="painel">
            <h2>Lista de Cursos</h2>
            <p className="destaque-info">
              Instituição: <strong>{instituicao.nome}</strong> (
              {instituicao.cidade})
            </p>
            <ul className="lista-registros">
              {cursos.map((curso) => (
                <li key={curso.id} className="item-lista">
                  <span>{curso.nome}</span>
                  <span className="status status-ativo">Ativo</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="rodape">
        <p>
          © {anoLetivo} Sistema Acadêmico — {instituicao.nome}. Todos os
          direitos reservados.
        </p>
      </footer>
    </>
  );
}

export default App;
