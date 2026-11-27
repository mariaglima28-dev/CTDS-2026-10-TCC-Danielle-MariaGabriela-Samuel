<style>
  .footer-aprimorai {
    --footer-bg: #a8485e;
    --footer-bg-dark: #8c394d;
    --footer-border: #6e303f;
    --footer-text: #fff5f7;
    --footer-text-muted: #f5cfd9;
    --footer-text-strong: #ffc1d1;
    --footer-accent: #6e303f;

    background: linear-gradient(180deg, var(--footer-bg) 0%, var(--footer-bg-dark) 100%);
    color: var(--footer-text);
    border-top: 4px solid var(--footer-border);
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    font-size: 0.875rem;
    line-height: 1.6;
    margin-top: 100px;
    width: 100%;
    box-sizing: border-box;
  }

  .footer-aprimorai *,
  .footer-aprimorai *::before,
  .footer-aprimorai *::after {
    box-sizing: border-box;
  }

  .footer-container {
    max-width: 82rem;
    margin: 0 auto;
    padding: 3rem 1.5rem 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
  }

  /* Grade principal de 4 colunas */
  .footer-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1.25fr;
    gap: 2.25rem;
    align-items: start;
  }

  /* Coluna 1: Marca e Descrição */
  .footer-brand-col {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .footer-brand-header {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .brand-name {
    font-size: 1.4rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }

  .brand-name strong {
    background-color: var(--footer-accent);
    color: var(--footer-text-strong);
    font-weight: 800;
    font-size: 0.95rem;
    padding: 0.12rem 0.45rem;
    border-radius: 0.45rem;
  }

  .brand-tagline {
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--footer-text-strong);
    margin: 0;
  }

  .footer-description {
    margin: 0;
    font-size: 0.85rem;
    color: var(--footer-text-muted);
    line-height: 1.65;
    max-width: 360px;
  }

  .footer-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.25rem;
  }

  .footer-badge-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background-color: rgba(110, 48, 63, 0.55);
    border: 1px solid rgba(255, 193, 209, 0.22);
    color: var(--footer-text);
    font-size: 0.74rem;
    font-weight: 600;
    padding: 0.3rem 0.7rem;
    border-radius: 9999px;
  }

  .footer-badge-pill i {
    color: var(--footer-text-strong);
    font-size: 0.72rem;
  }

  /* Títulos e listas de colunas */
  .footer-col-title {
    margin: 0 0 1rem;
    font-size: 0.8rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--footer-text-strong);
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .footer-nav-list,
  .footer-info-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .footer-nav-list a {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    color: var(--footer-text);
    text-decoration: none;
    font-size: 0.86rem;
    font-weight: 500;
    transition: color 0.2s ease, transform 0.2s ease;
  }

  .footer-nav-list a i {
    width: 16px;
    text-align: center;
    color: var(--footer-text-strong);
    font-size: 0.82rem;
    opacity: 0.9;
  }

  .footer-nav-list a:hover {
    color: var(--footer-text-strong);
    transform: translateX(3px);
  }

  .footer-nav-list a.footer-link-sair {
    color: #ffd6e0;
    font-weight: 700;
  }

  .footer-nav-list a.footer-link-sair:hover {
    color: #ffffff;
  }

  /* Coluna 4: Informações Institucionais e Suporte */
  .footer-info-list li {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-size: 0.84rem;
    color: var(--footer-text-muted);
    line-height: 1.5;
  }

  .footer-info-list li i {
    margin-top: 3px;
    width: 16px;
    text-align: center;
    color: var(--footer-text-strong);
    flex-shrink: 0;
  }

  .footer-info-list li strong {
    color: #ffffff;
    font-weight: 600;
  }

  .footer-status-box {
    margin-top: 0.9rem;
    padding: 0.65rem 0.9rem;
    background-color: rgba(110, 48, 63, 0.5);
    border: 1px solid rgba(255, 193, 209, 0.2);
    border-radius: 0.85rem;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--footer-text);
  }

  .footer-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    background-color: #34d399;
    box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.25);
    flex-shrink: 0;
  }

  /* Barra inferior: Créditos + Copyright */
  .footer-bottom {
    padding-top: 1.4rem;
    border-top: 1px solid rgba(255, 193, 209, 0.22);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.85rem 1.5rem;
    font-size: 0.82rem;
    color: var(--footer-text-muted);
  }

  .footer-credits,
  .footer-copyright {
    margin: 0;
  }

  .footer-credits strong {
    color: #ffffff;
    font-weight: 700;
  }

  .footer-copyright {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
  }

  .footer-version {
    background-color: var(--footer-accent);
    color: var(--footer-text-strong);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.18rem 0.55rem;
    border-radius: 9999px;
  }

  /* Responsividade */
  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem;
    }
  }

  @media (max-width: 640px) {
    .footer-container {
      padding: 2.25rem 1.25rem 1.5rem;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 1.75rem;
    }

    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>

<footer class="footer-aprimorai" role="contentinfo">
  <div class="footer-container">
    <div class="footer-grid">

      <!-- COLUNA 1: IDENTIDADE -->
      <div class="footer-brand-col">
        <div class="footer-brand-header">
          <span class="footer-brand-icon" aria-hidden="true">
            <i class="fa-solid fa-graduation-cap"></i>
          </span>
          <span class="brand-name">Aprimor<strong>AI</strong></span>
        </div>

        <p class="brand-tagline">Ambiente de Aprendizagem Adaptativa</p>

        <p class="footer-description">
          Plataforma educacional inteligente dedicada ao acompanhamento pedagógico, gestão de turmas, criação de atividades e planejamento docente com apoio de Inteligência Artificial.
        </p>

        <div class="footer-badges">
          <span class="footer-badge-pill">
            <i class="fa-solid fa-shield-halved"></i> Conformidade LGPD
          </span>
          <span class="footer-badge-pill">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Ensino Adaptativo
          </span>
        </div>
      </div>

      <!-- COLUNA 2: NAVEGAÇÃO PRINCIPAL (ESPELHO DO HEADER) -->
      <nav aria-label="Navegação do sistema">
        <h3 class="footer-col-title">
          <i class="fa-solid fa-compass"></i> Navegação
        </h3>
        <ul class="footer-nav-list">
          <li>
            <a href="index.php">
              <i class="fa-solid fa-house"></i> Início
            </a>
          </li>
          <li>
            <a href="aulas.php">
              <i class="fa-solid fa-book-open"></i> Aulas
            </a>
          </li>
          <li>
            <a href="atividades.php">
              <i class="fa-solid fa-clipboard-list"></i> Atividades
            </a>
          </li>
          <li>
            <a href="turmas.php">
              <i class="fa-solid fa-users"></i> Turmas
            </a>
          </li>
          <li>
            <a href="planejamento.php">
              <i class="fa-solid fa-wand-magic-sparkles"></i> Planejamento IA
            </a>
          </li>
        </ul>
      </nav>

      <!-- COLUNA 3: CONTA E PRIVACIDADE -->
      <nav aria-label="Conta e políticas">
        <h3 class="footer-col-title">
          <i class="fa-solid fa-user-gear"></i> Conta &amp; Legal
        </h3>
        <ul class="footer-nav-list">
          <li>
            <a href="perfil.php">
              <i class="fa-solid fa-user"></i> Meu Perfil
            </a>
          </li>
          <li>
            <a href="javascript:void(0);" onclick="if (typeof window.abrirModalPrivacidade === 'function') { window.abrirModalPrivacidade(); }">
              <i class="fa-solid fa-shield-halved"></i> Política de Privacidade
            </a>
          </li>
          <li>
            <a href="#termos-de-uso">
              <i class="fa-solid fa-file-contract"></i> Termos de Uso
            </a>
          </li>
          <li>
            <a href="../../../logout.php" class="footer-link-sair">
              <i class="fa-solid fa-right-from-bracket"></i> Sair do Sistema
            </a>
          </li>
        </ul>
      </nav>

      <!-- COLUNA 4: SUPORTE E INFORMAÇÕES INSTITUCIONAIS -->
      <div>
        <h3 class="footer-col-title">
          <i class="fa-solid fa-headset"></i> Suporte &amp; Informações
        </h3>
        <ul class="footer-info-list">
          <li>
            <i class="fa-solid fa-envelope"></i>
            <span><strong>Suporte:</strong> contato@aprimorai.edu.br</span>
          </li>
          <li>
            <i class="fa-solid fa-clock"></i>
            <span><strong>Atendimento:</strong> Seg. a Sex., 08h às 17h</span>
          </li>
          <li>
            <i class="fa-solid fa-scale-balanced"></i>
            <span><strong>Proteção de Dados:</strong> Lei nº 13.709/2018 (LGPD)</span>
          </li>
        </ul>

        <div class="footer-status-box">
          <span class="footer-status-dot" aria-hidden="true"></span>
          <span>Sistema Escolar Operacional</span>
        </div>
      </div>

    </div>

    <!-- FAIXA INFERIOR: CRÉDITOS E COPYRIGHT -->
    <div class="footer-bottom">
      <p class="footer-credits">
        Desenvolvido por <strong>Samuel Silva Tironi</strong>, <strong>Danielle Alves Lima</strong> e <strong>Maria Gabriela Pieri de Lima</strong>
      </p>

      <p class="footer-copyright">
        <span>© 2026 AprimorAI. Todos os direitos reservados.</span>
        <span class="footer-version">v1.0</span>
      </p>
    </div>
  </div>
</footer>