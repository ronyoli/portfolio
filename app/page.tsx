const projects = [
  {
    code: "CASO 01-A",
    title: "SENTINEL",
    category: "MONITORAMENTO",
    description:
      "Painel operacional que transforma sinais críticos em decisões rápidas, com arquitetura resiliente e leitura em tempo real.",
    stack: ["REACT", "NODE.JS", "POSTGRES", "REAL-TIME"],
    status: "CONCLUÍDO",
  },
  {
    code: "CASO 02-C",
    title: "VAULT",
    category: "SEGURANÇA",
    description:
      "Sistema de acesso e auditoria criado para proteger dados sensíveis sem tornar a experiência do usuário hostil.",
    stack: ["TYPESCRIPT", "API REST", "JWT", "DOCKER"],
    status: "EM CAMPO",
  },
  {
    code: "CASO 03-F",
    title: "NIGHTSHIFT",
    category: "AUTOMAÇÃO",
    description:
      "Fluxo de automação para operações repetitivas, com rastreabilidade, alertas e uma interface feita para equipes reais.",
    stack: ["NEXT.JS", "PYTHON", "WEBHOOKS", "CLOUD"],
    status: "PROTÓTIPO",
  },
];

const arsenal = [
  { number: "01", label: "FRONT-END", items: "React · Next.js · TypeScript" },
  { number: "02", label: "BACK-END", items: "Node.js · APIs REST · .NET" },
  { number: "03", label: "DADOS", items: "PostgreSQL · SQL · Cache" },
  { number: "04", label: "OPERAÇÕES", items: "Docker · Git · Cloud" },
];

const fieldLog = [
  {
    code: "PROTOCOLO 001",
    title: "ENTENDER O PROBLEMA",
    text: "Antes da primeira linha de código, contexto, risco e objetivo entram no mesmo mapa.",
  },
  {
    code: "PROTOCOLO 002",
    title: "CONSTRUIR COM CLAREZA",
    text: "Interfaces legíveis, arquitetura sustentável e decisões que sobrevivem à entrega.",
  },
  {
    code: "PROTOCOLO 003",
    title: "OBSERVAR E EVOLUIR",
    text: "Testar, medir e documentar para que o sistema continue saudável quando o cenário muda.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        PULAR PARA O CONTEÚDO
      </a>

      <div className="site-stage">
        <main className="case-file" id="inicio">
          <div className="registration" aria-hidden="true">
            <span className="reg-mark reg-one" />
            <span className="reg-mark reg-two" />
          </div>

          <header className="topbar">
            <a className="archive-mark" href="#inicio" aria-label="Voltar ao início">
              <span className="archive-icon">RO</span>
              <span>
                Arquivo de
                <br />
                Sistemas
              </span>
            </a>

            <nav className="navigation" aria-label="Navegação principal">
              <a href="#inicio">INDEX</a>
              <a href="#perfil">PERFIL</a>
              <a href="#casos">CASOS</a>
              <a href="#arsenal">ARSENAL</a>
              <a href="#trajetoria">TRAJETÓRIA</a>
              <a href="#contato">CONTATO</a>
            </nav>

            <div className="status">
              <span aria-hidden="true" />
              SOBREVIVENTE ID: RO-001
            </div>
          </header>

          <div id="conteudo" className="hero-board">
            <section className="hero" aria-labelledby="headline">
              <p className="case-label">Relatório de incidente // 24.07</p>
              <h1 id="headline">
                SISTEMAS QUE <span className="cut">SOBREVIVEM</span> AO CAOS.
              </h1>
              <p className="abstract">
                Desenvolvedor full-stack focado em experiências digitais robustas,
                interfaces tensas e código preparado para o mundo real.
              </p>

              <div className="hero-lower">
                <div className="actions">
                  <a className="button" href="#casos">
                    ABRIR DOSSIÊ <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button secondary" href="#perfil">
                    LER PERFIL <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <div className="clearance" aria-label="Acesso autorizado, nível quatro">
                  Acesso
                  <br />
                  autorizado
                  <small>NÍVEL 04</small>
                </div>
              </div>
            </section>

            <aside className="evidence-zone" aria-label="Projeto em destaque">
              <span className="thread thread-one" aria-hidden="true" />
              <span className="thread thread-two" aria-hidden="true" />
              <span className="thread thread-three" aria-hidden="true" />

              <article className="project-paper featured-paper">
                <p className="project-code">Registro ativo / 006</p>
                <h2>
                  PROJETO //<span>SENTINEL</span>
                </h2>
                <p className="project-description">
                  Plataforma de monitoramento que transforma sinais críticos em decisões
                  rápidas, com arquitetura resiliente e uma interface de alto contraste.
                </p>
                <ul className="project-meta" aria-label="Tecnologias do projeto">
                  <li>REACT</li>
                  <li>NODE.JS</li>
                  <li>POSTGRES</li>
                  <li>REAL-TIME</li>
                </ul>
              </article>

              <div className="field-note">
                <p>
                  Protocolos claros. Sistemas observáveis. Nenhuma decisão visual sem
                  função.
                </p>
                <strong>DISPONÍVEL PARA NOVOS CASOS →</strong>
              </div>
            </aside>
          </div>

          <div className="metrics" aria-label="Resumo profissional">
            <div className="footer-signal">
              <span>Última transmissão</span>
              <strong>Operação em andamento.</strong>
            </div>
            <div className="metric">
              <small>Casos em exibição</small>
              <strong>03 PROJETOS</strong>
            </div>
            <div className="metric red-metric">
              <small>Status operacional</small>
              <strong>DISPONÍVEL</strong>
            </div>
            <div className="metric">
              <small>Especialidade</small>
              <strong>FULL-STACK</strong>
            </div>
          </div>

          <section className="document-section profile-section" id="perfil">
            <header className="section-heading">
              <div>
                <span className="eyebrow">DOCUMENTO 01 // IDENTIFICAÇÃO</span>
                <h2>QUEM ESTÁ POR TRÁS DO CÓDIGO.</h2>
              </div>
              <span className="page-code">PÁG. 02 / 06</span>
            </header>

            <div className="profile-grid">
              <div className="identity-card" aria-label="Identificação de R. Oliveira">
                <div className="portrait-placeholder" aria-hidden="true">
                  <span>RO</span>
                  <i />
                </div>
                <div className="identity-data">
                  <span>NOME DE CAMPO</span>
                  <strong>R. OLIVEIRA</strong>
                  <span>FUNÇÃO</span>
                  <strong>DESENVOLVEDOR FULL-STACK</strong>
                  <span>STATUS</span>
                  <strong className="green-type">ATIVO</strong>
                </div>
                <div className="paperclip" aria-hidden="true" />
              </div>

              <div className="profile-copy">
                <p className="lead-copy">
                  Eu transformo problemas nebulosos em produtos digitais claros,
                  confiáveis e preparados para crescer.
                </p>
                <p>
                  Trabalho entre interface, regra de negócio e infraestrutura. Meu foco é
                  construir experiências que continuem compreensíveis quando o projeto fica
                  complexo — para quem usa e para quem mantém.
                </p>

                <div className="principles" aria-label="Princípios de trabalho">
                  <article>
                    <span>01</span>
                    <h3>CLAREZA</h3>
                    <p>Informação certa, no momento certo.</p>
                  </article>
                  <article>
                    <span>02</span>
                    <h3>RESILIÊNCIA</h3>
                    <p>Sistemas que falham de forma segura.</p>
                  </article>
                  <article>
                    <span>03</span>
                    <h3>CONTEXTO</h3>
                    <p>Tecnologia conectada ao problema real.</p>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className="document-section cases-section" id="casos">
            <header className="section-heading inverse-heading">
              <div>
                <span className="eyebrow">ARQUIVO 02 // EVIDÊNCIAS</span>
                <h2>CASOS SOB INVESTIGAÇÃO.</h2>
              </div>
              <p>
                Três exemplos demonstrativos. Os seus repositórios entram aqui quando o
                arquivo do GitHub for conectado.
              </p>
            </header>

            <div className="case-grid">
              {projects.map((project, index) => (
                <article className="case-card" key={project.code}>
                  <span className="case-tab">{project.code}</span>
                  <div className="case-card-head">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3>
                    <span>0{index + 1} //</span> {project.title}
                  </h3>
                  <p>{project.description}</p>
                  <ul className="project-meta" aria-label={`Tecnologias do ${project.title}`}>
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <a href="#contato">
                    ABRIR REGISTRO <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="document-section arsenal-section" id="arsenal">
            <header className="section-heading">
              <div>
                <span className="eyebrow">DOCUMENTO 03 // RECURSOS</span>
                <h2>ARSENAL TÉCNICO.</h2>
              </div>
              <span className="page-code">PÁG. 04 / 06</span>
            </header>

            <div className="arsenal-layout">
              <div className="arsenal-grid">
                {arsenal.map((item) => (
                  <article key={item.number}>
                    <span>{item.number}</span>
                    <h3>{item.label}</h3>
                    <p>{item.items}</p>
                  </article>
                ))}
              </div>

              <aside className="protocol-note">
                <span>NOTA DO OPERADOR</span>
                <p>
                  Ferramentas mudam. O protocolo permanece: entender o contexto, escolher a
                  tecnologia certa e deixar o sistema melhor documentado do que foi encontrado.
                </p>
                <strong>STACK EM ATUALIZAÇÃO CONTÍNUA</strong>
              </aside>
            </div>
          </section>

          <section className="document-section trajectory-section" id="trajetoria">
            <header className="section-heading">
              <div>
                <span className="eyebrow">DOCUMENTO 04 // REGISTRO DE CAMPO</span>
                <h2>COMO A OPERAÇÃO ACONTECE.</h2>
              </div>
              <span className="page-code">PÁG. 05 / 06</span>
            </header>

            <ol className="field-log">
              {fieldLog.map((entry, index) => (
                <li key={entry.code}>
                  <span className="log-index">0{index + 1}</span>
                  <div>
                    <small>{entry.code}</small>
                    <h3>{entry.title}</h3>
                    <p>{entry.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="contact-section" id="contato">
            <div className="contact-stamp" aria-hidden="true">
              CANAL
              <br />
              SEGURO
            </div>
            <div className="contact-copy">
              <span className="eyebrow">ÚLTIMO DOCUMENTO // CONTATO</span>
              <h2>VAMOS ABRIR UM NOVO CASO?</h2>
              <p>
                O portfólio já está pronto para receber seus dados reais. Envie seu GitHub,
                e-mail e LinkedIn para ativar os canais e substituir os projetos de demonstração.
              </p>
            </div>

            <div className="contact-dossier" aria-label="Canais a conectar">
              <div>
                <span>01</span>
                <strong>GITHUB</strong>
                <em>PENDENTE</em>
              </div>
              <div>
                <span>02</span>
                <strong>E-MAIL</strong>
                <em>PENDENTE</em>
              </div>
              <div>
                <span>03</span>
                <strong>LINKEDIN</strong>
                <em>PENDENTE</em>
              </div>
              <a href="#inicio">
                RETORNAR AO INDEX <span aria-hidden="true">↑</span>
              </a>
            </div>
          </section>

          <footer className="final-footer">
            <span>R. OLIVEIRA // ARQUIVO DE SISTEMAS</span>
            <span>DOCUMENTO CONFIDENCIAL // CÓPIA 001</span>
            <span>2026</span>
          </footer>

          <div className="side-index" aria-hidden="true">
            DOCUMENTO CONFIDENCIAL // CÓPIA 001
          </div>
        </main>
      </div>
    </>
  );
}
