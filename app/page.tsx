const projects = [
  {
    code: "CASO 01-A",
    title: "RD CART API",
    category: "API REST",
    description:
      "API de carrinho de compras com controle de itens, quantidades e carrinhos abandonados, desenvolvida como desafio técnico da RD Station.",
    stack: ["RUBY", "RAILS", "POSTGRES", "REDIS", "SIDEKIQ", "RSPEC"],
    status: "PÚBLICO",
    url: "https://github.com/ronyoli/rd_cart_api",
  },
  {
    code: "ARQUIVO 02-P",
    title: "RONYOLI",
    category: "PERFIL TÉCNICO",
    description:
      "Repositório de apresentação de Ronaldo de Oliveira, com idiomas, tecnologias e a identidade profissional usada no GitHub.",
    stack: ["JAVASCRIPT", "ANGULAR", ".NET", "REST", "DOCKER"],
    status: "PÚBLICO",
    url: "https://github.com/ronyoli/Ronyoli",
  },
];

const arsenal = [
  { number: "01", label: "FRONT-END", items: "JavaScript · Angular" },
  { number: "02", label: "BACK-END", items: "Ruby on Rails · .NET · APIs REST" },
  { number: "03", label: "DADOS", items: "PostgreSQL · Redis" },
  { number: "04", label: "OPERAÇÕES", items: "Docker · Sidekiq · RSpec · Git" },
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
                <p className="project-code">Registro ativo / 001</p>
                <h2>
                  RD CART //<span>API</span>
                </h2>
                <p className="project-description">
                  API RESTful de e-commerce com PostgreSQL, Redis e Sidekiq para controlar
                  itens e automatizar o tratamento de carrinhos abandonados.
                </p>
                <ul className="project-meta" aria-label="Tecnologias do projeto">
                  <li>RUBY</li>
                  <li>RAILS</li>
                  <li>POSTGRES</li>
                  <li>REDIS</li>
                </ul>
                <a
                  className="paper-link"
                  href="https://github.com/ronyoli/rd_cart_api"
                  target="_blank"
                  rel="noreferrer"
                >
                  VER CÓDIGO NO GITHUB <span aria-hidden="true">↗</span>
                </a>
              </article>

              <div className="field-note">
                <p>
                  Quatro endpoints, testes com RSpec e processamento em segundo plano para
                  manter o carrinho saudável.
                </p>
                <strong>REPOSITÓRIO PÚBLICO // ACESSO LIBERADO →</strong>
              </div>
            </aside>
          </div>

          <div className="metrics" aria-label="Resumo profissional">
            <div className="footer-signal">
              <span>Última transmissão</span>
              <strong>Operação em andamento.</strong>
            </div>
            <div className="metric">
              <small>Arquivos públicos</small>
              <strong>02 REPOSITÓRIOS</strong>
            </div>
            <div className="metric red-metric">
              <small>Status operacional</small>
              <strong>DISPONÍVEL</strong>
            </div>
            <div className="metric">
              <small>Projeto em destaque</small>
              <strong>BACK-END</strong>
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
                <figure className="operative-portrait">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/agent-ro-dossier.png"
                    alt="Mascote anime de Ronaldo Oliveira como agente tático em um dossiê investigativo"
                    width="1254"
                    height="1254"
                  />
                  <figcaption>
                    <span>EVIDÊNCIA VISUAL 05-A</span>
                    <strong>AGENTE RO // ATIVO</strong>
                  </figcaption>
                </figure>
                <div className="identity-data">
                  <span>NOME DE CAMPO</span>
                  <strong>RONALDO DE OLIVEIRA</strong>
                  <span>FUNÇÃO</span>
                  <strong>DESENVOLVEDOR FULL-STACK</strong>
                  <span>STATUS</span>
                  <strong className="green-type">ATIVO</strong>
                </div>
                <div className="paperclip" aria-hidden="true" />
              </div>

              <div className="profile-copy">
                <p className="lead-copy">
                  Sou Ronaldo de Oliveira, desenvolvedor de software focado em aplicações
                  organizadas, APIs confiáveis e código preparado para evoluir.
                </p>
                <p>
                  Minha experiência pública reúne Angular, .NET, APIs REST e Docker. No RD
                  Cart API, aprofundei Ruby on Rails, PostgreSQL, Redis, Sidekiq e testes com
                  RSpec em uma aplicação completa de e-commerce.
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
                Repositórios públicos encontrados no GitHub pessoal de Ronaldo de Oliveira.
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
                    <span>0{index + 1} {"//"}</span> {project.title}
                  </h3>
                  <p>{project.description}</p>
                  <ul className="project-meta" aria-label={`Tecnologias do ${project.title}`}>
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    ABRIR NO GITHUB <span aria-hidden="true">↗</span>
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
                Tem um projeto em mente ou uma oportunidade para conversar? Escolha um dos
                canais ao lado e vamos abrir esse novo caso.
              </p>
            </div>

            <div className="contact-dossier" aria-label="Canais de contato">
              <div>
                <span>01</span>
                <strong>GITHUB</strong>
                <a href="https://github.com/ronyoli" target="_blank" rel="noreferrer">
                  ABRIR ↗
                </a>
              </div>
              <div>
                <span>02</span>
                <strong>E-MAIL</strong>
                <a href="mailto:ronaldo79d@gmail.com" aria-label="Enviar e-mail para Ronaldo">
                  ENVIAR ↗
                </a>
              </div>
              <div>
                <span>03</span>
                <strong>LINKEDIN</strong>
                <a
                  href="https://www.linkedin.com/in/ronaldo-santana-08165a218/"
                  target="_blank"
                  rel="noreferrer"
                >
                  CONECTAR ↗
                </a>
              </div>
              <a href="#inicio">
                RETORNAR AO INDEX <span aria-hidden="true">↑</span>
              </a>
            </div>
          </section>

          <footer className="final-footer">
            <span>RONALDO DE OLIVEIRA // ARQUIVO DE SISTEMAS</span>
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
