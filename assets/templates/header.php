<?php
require_once __DIR__ . "/../../config/db_connect.php";

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// --------------------------------------------------
// VALIDAÇÃO AUTOMÁTICA DO PERFIL PELA PASTA
// --------------------------------------------------

$pastasPermitidas = ['aluno', 'professor', 'gestor'];

// Descobre a pasta da página atual
$perfilPagina = strtolower(
    basename(dirname($_SERVER['SCRIPT_FILENAME']))
);

// Perfil do usuário
$perfilUsuario = strtolower(
    trim($_SESSION['tipoUser'] ?? '')
);

if (in_array($perfilPagina, $pastasPermitidas)) {

    // Usuário precisa estar logado
    if (!isset($_SESSION['usuarioLogado']) || $_SESSION['usuarioLogado'] != true) {
        header("Location: ../../../login.php");
        exit;
    }

    // Usuário precisa ter o mesmo perfil da pasta
    if ($perfilUsuario !== $perfilPagina) {
        header("Location: ../../../login.php");
        exit;
    }
}

$baseUrl = '/mariag/PROJETO';

$tipoUser = strtolower(
    trim($_SESSION['tipoUser'] ?? '')
);

$usuarioLogado = (
    isset($_SESSION['usuarioLogado']) &&
    $_SESSION['usuarioLogado'] == true
);
?>

<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/mariag/PROJETO/assets/css/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <title><?php if (isset($tituloPagina)) {
                echo "AprimorAI - $tituloPagina";
            } else {
                echo "AprimorAI";
            } ?></title>

    <!-- Restaura preferências de acessibilidade antes da renderização para evitar piscar a tela -->
    <script>
        (function() {
            const html = document.documentElement;
            const fontScale = localStorage.getItem('aprimorai_font_scale');
            if (fontScale) html.style.fontSize = fontScale + '%';
            if (localStorage.getItem('aprimorai_contraste') === '1') html.classList.add('acessibilidade-contraste');
            if (localStorage.getItem('aprimorai_cinza') === '1') html.classList.add('acessibilidade-cinza');
            if (localStorage.getItem('aprimorai_leitura') === '1') html.classList.add('acessibilidade-leitura');
            if (localStorage.getItem('aprimorai_links') === '1') html.classList.add('acessibilidade-links');
        })();
    </script>

    <style>
        .barra-azul {
            width: 100%;
            height: 20px;
            background-color: #8daec3;
        }

        .barra-branca {
            width: 100%;
            min-height: 60px;
            background-color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            flex-wrap: wrap;
            gap: 18px 24px;
            padding: 10px 20px;
            box-sizing: border-box;
            position: relative;
            z-index: 100;
        }

        .barra-branca>a,
        .barra-branca>a:visited {
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #8daec3 !important;
            font-weight: 700;
            text-decoration: none;
            transition: color 0.2s ease;
        }

        .barra-branca>a:hover {
            color: #7398b0 !important;
        }

        /* ==========================================================
           COMPONENTE DE ACESSIBILIDADE (CANTO DIREITO)
           ========================================================== */
        .acessibilidade-wrapper {
            margin-left: auto;
            position: relative;
            display: flex;
            align-items: center;
            flex-shrink: 0;
        }

        .btn-acessibilidade-toggle {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            height: 38px;
            padding: 0 14px;
            background-color: #daf0f2;
            color: #134e4a;
            border: 1px solid #b8e2e6;
            border-radius: 9999px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.8125rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn-acessibilidade-toggle:hover,
        .btn-acessibilidade-toggle[aria-expanded="true"] {
            background-color: #c0576f;
            color: #ffffff;
            border-color: #c0576f;
        }

        .btn-acessibilidade-toggle svg {
            width: 17px;
            height: 17px;
            flex-shrink: 0;
        }

        /* Painel Dropdown */
        .painel-acessibilidade {
            position: absolute;
            top: calc(100% + 10px);
            right: 0;
            width: 280px;
            background-color: #ffffff;
            border: 1px solid #f0e2d5;
            border-top: 4px solid #c0576f;
            border-radius: 1.25rem;
            padding: 1rem;
            box-shadow: 0 12px 28px rgba(30, 41, 59, 0.14);
            display: none;
            flex-direction: column;
            gap: 0.75rem;
            z-index: 999;
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .painel-acessibilidade.aberto {
            display: flex;
        }

        .painel-acessibilidade-titulo {
            margin: 0;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid #f1f5f9;
            font-size: 0.85rem;
            font-weight: 800;
            color: #1e293b;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .acess-grupo-fonte {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: #fff8f0;
            border: 1px solid #f0e2d5;
            border-radius: 0.875rem;
            padding: 0.45rem 0.65rem;
        }

        .acess-grupo-fonte span {
            font-size: 0.75rem;
            font-weight: 700;
            color: #475569;
        }

        .acess-botoes-fonte {
            display: flex;
            gap: 4px;
        }

        .acess-botoes-fonte button {
            width: 32px;
            height: 30px;
            border-radius: 0.5rem;
            border: 1px solid #cbd5e1;
            background-color: #ffffff;
            color: #1e293b;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.75rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s ease;
        }

        .acess-botoes-fonte button:hover {
            background-color: #fff1f2;
            border-color: #c0576f;
            color: #c0576f;
        }

        .acess-opcao-btn {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.55rem 0.75rem;
            border-radius: 0.875rem;
            border: 1px solid #e2e8f0;
            background-color: #f8fafc;
            color: #334155;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.78rem;
            font-weight: 700;
            cursor: pointer;
            text-align: left;
            transition: all 0.15s ease;
        }

        .acess-opcao-btn:hover {
            background-color: #fff1f2;
            border-color: #fecdd3;
            color: #c0576f;
        }

        .acess-opcao-btn[aria-pressed="true"] {
            background-color: #daf0f2;
            border-color: #0f766e;
            color: #134e4a;
        }

        .acess-status-pill {
            font-size: 0.65rem;
            padding: 2px 7px;
            border-radius: 9999px;
            background-color: #e2e8f0;
            color: #475569;
            font-weight: 800;
        }

        .acess-opcao-btn[aria-pressed="true"] .acess-status-pill {
            background-color: #0f766e;
            color: #ffffff;
        }

        .acess-reset-btn {
            margin-top: 0.15rem;
            width: 100%;
            height: 36px;
            border-radius: 0.75rem;
            border: 1px solid #fecdd3;
            background-color: #fff1f2;
            color: #c0576f;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.75rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s ease;
        }

        .acess-reset-btn:hover {
            background-color: #c0576f;
            color: #ffffff;
        }

        /* ==========================================================
           MODOS DE ACESSIBILIDADE GLOBAIS
           ========================================================== */

        /* 1. Escala de Cinza */
        html.acessibilidade-cinza {
            filter: grayscale(100%) !important;
        }

        /* 2. Espaçamento Ampliado (Leitura Fácil / Dislexia) */
        html.acessibilidade-leitura body,
        html.acessibilidade-leitura p,
        html.acessibilidade-leitura a,
        html.acessibilidade-leitura span,
        html.acessibilidade-leitura label,
        html.acessibilidade-leitura td,
        html.acessibilidade-leitura th,
        html.acessibilidade-leitura li {
            letter-spacing: 0.06em !important;
            word-spacing: 0.14em !important;
            line-height: 1.75 !important;
        }

        /* 3. Destaque em Links e Botões */
        html.acessibilidade-links a,
        html.acessibilidade-links button {
            text-decoration: underline !important;
            outline: 2px dashed #c0576f !important;
            outline-offset: 2px !important;
        }

        /* 4. Alto Contraste */
        html.acessibilidade-contraste,
        html.acessibilidade-contraste body,
        html.acessibilidade-contraste .barra-branca,
        html.acessibilidade-contraste main,
        html.acessibilidade-contraste section,
        html.acessibilidade-contraste article,
        html.acessibilidade-contraste aside,
        html.acessibilidade-contraste form,
        html.acessibilidade-contraste table,
        html.acessibilidade-contraste th,
        html.acessibilidade-contraste td,
        html.acessibilidade-contraste .painel-acessibilidade,
        html.acessibilidade-contraste .kpi-card,
        html.acessibilidade-contraste .card,
        html.acessibilidade-contraste .auth-card,
        html.acessibilidade-contraste .welcome-banner,
        html.acessibilidade-contraste .tabela-container {
            background-color: #000000 !important;
            background-image: none !important;
            color: #ffffff !important;
            border-color: #ffffff !important;
        }

        html.acessibilidade-contraste .barra-azul {
            background-color: #ffff00 !important;
        }

        html.acessibilidade-contraste h1,
        html.acessibilidade-contraste h2,
        html.acessibilidade-contraste h3,
        html.acessibilidade-contraste h4,
        html.acessibilidade-contraste p,
        html.acessibilidade-contraste span,
        html.acessibilidade-contraste label,
        html.acessibilidade-contraste strong,
        html.acessibilidade-contraste small {
            color: #ffffff !important;
        }

        html.acessibilidade-contraste a,
        html.acessibilidade-contraste a:visited {
            color: #ffff00 !important;
            text-decoration: underline !important;
        }

        html.acessibilidade-contraste button,
        html.acessibilidade-contraste input,
        html.acessibilidade-contraste select,
        html.acessibilidade-contraste textarea {
            background-color: #000000 !important;
            color: #ffff00 !important;
            border: 1.5px solid #ffff00 !important;
        }

        @media (max-width: 640px) {
            .btn-acessibilidade-toggle span {
                display: none;
            }

            .painel-acessibilidade {
                width: 260px;
                right: 0;
            }
        }
    </style>
</head>

<body>

    <?php if ($usuarioLogado): ?>
        <nav class="barra-azul"></nav>
        <nav class="barra-branca" aria-label="Navegação principal">
            <?php if ($tipoUser === 'gestor'): ?>
                <a href="<?= $baseUrl ?>/app/views/gestor/index.php">Início</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/cadastro.php">Cadastro</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/alunos.php">Alunos</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/professores.php">Professores</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/turmas.php">Turmas</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/disciplinas.php">Disciplinas</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/analise.php">Análise de desempenho escolar</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/boletim.php">Boletins</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/planejamento_geral.php">Planejamento geral</a>
                <a href="<?= $baseUrl ?>/app/views/gestor/incidentes.php">Incidentes IA</a>
            <?php elseif ($tipoUser === 'professor'): ?>
                <a href="<?= $baseUrl ?>/app/views/professor/index.php">Início</a>
                <a href="<?= $baseUrl ?>/app/views/professor/turmas.php">Minhas turmas</a>
                <a href="<?= $baseUrl ?>/app/views/professor/planejamento.php">Planejamento</a>
                <a href="<?= $baseUrl ?>/app/views/professor/aulas.php">Aulas</a>
                <a href="<?= $baseUrl ?>/app/views/professor/frequencia.php">Frequência</a>
                <a href="<?= $baseUrl ?>/app/views/professor/atividades.php">Atividades</a>
                <a href="<?= $baseUrl ?>/app/views/professor/quizzes.php">Quiz</a>
                <a href="<?= $baseUrl ?>/app/views/professor/correcao.php">Correção</a>
                <a href="<?= $baseUrl ?>/app/views/professor/notas.php">Notas</a>
                <a href="<?= $baseUrl ?>/app/views/professor/feedbacks.php">Feedbacks</a>
                <a href="<?= $baseUrl ?>/app/views/professor/analise_desempenho.php">Análise</a>
                <a href="<?= $baseUrl ?>/app/views/professor/analise_individual.php">Individual</a>
                <a href="<?= $baseUrl ?>/app/views/professor/metas.php">Metas</a>
                <a href="<?= $baseUrl ?>/app/views/professor/chat_professor.php">Chat</a>
            <?php elseif ($tipoUser === 'aluno'): ?>
                <a href="<?= $baseUrl ?>/app/views/aluno/index.php">Início</a>
                <a href="<?= $baseUrl ?>/app/views/aluno/disciplinas.php">Minha turma</a>
                <a href="<?= $baseUrl ?>/app/views/aluno/atividade.php">Atividades</a>
                <a href="<?= $baseUrl ?>/app/views/aluno/notas.php">Notas</a>
                <a href="<?= $baseUrl ?>/app/views/aluno/metas.php">Metas</a>
                <a href="<?= $baseUrl ?>/app/views/aluno/chat_aluno.php">Chat</a>
            <?php endif; ?>
            <a href="<?= $baseUrl ?>/app/views/perfil/perfil.php">Meu perfil</a>
            <a href="<?= $baseUrl ?>/app/views/perfil/logout.php">Sair</a>

            <!-- Canto direito: Menu de Acessibilidade -->
            <div class="acessibilidade-wrapper" id="acessibilidadeWrapper">
                <button
                    type="button"
                    class="btn-acessibilidade-toggle"
                    id="btnAcessibilidadeToggle"
                    aria-expanded="false"
                    aria-controls="painelAcessibilidade"
                    aria-label="Abrir opções de acessibilidade">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="4.5" r="2"></circle>
                        <path d="M4.5 9.5h15"></path>
                        <path d="M12 9.5v5"></path>
                        <path d="M8.5 20.5 12 14.5l3.5 6"></path>
                    </svg>
                    <span>Acessibilidade</span>
                </button>

                <div
                    class="painel-acessibilidade"
                    id="painelAcessibilidade"
                    role="region"
                    aria-label="Recursos de acessibilidade">
                    <p class="painel-acessibilidade-titulo">
                        <span>Recursos de Acessibilidade</span>
                    </p>

                    <div class="acess-grupo-fonte">
                        <span>Tamanho do texto</span>
                        <div class="acess-botoes-fonte">
                            <button type="button" id="btnFonteDiminuir" title="Diminuir fonte" aria-label="Diminuir tamanho da fonte">A-</button>
                            <button type="button" id="btnFonteNormal" title="Tamanho padrão" aria-label="Restaurar tamanho padrão da fonte">A</button>
                            <button type="button" id="btnFonteAumentar" title="Aumentar fonte" aria-label="Aumentar tamanho da fonte">A+</button>
                        </div>
                    </div>

                    <button type="button" class="acess-opcao-btn" id="btnAltoContraste" aria-pressed="false">
                        <span>Alto contraste</span>
                        <span class="acess-status-pill">OFF</span>
                    </button>

                    <button type="button" class="acess-opcao-btn" id="btnEscalaCinza" aria-pressed="false">
                        <span>Escala de cinza</span>
                        <span class="acess-status-pill">OFF</span>
                    </button>

                    <button type="button" class="acess-opcao-btn" id="btnLeituraFacil" aria-pressed="false">
                        <span>Espaçamento de leitura</span>
                        <span class="acess-status-pill">OFF</span>
                    </button>

                    <button type="button" class="acess-opcao-btn" id="btnDestacarLinks" aria-pressed="false">
                        <span>Destacar links e botões</span>
                        <span class="acess-status-pill">OFF</span>
                    </button>

                    <button type="button" class="acess-reset-btn" id="btnResetAcessibilidade">
                        Restaurar padrão
                    </button>
                </div>
            </div>
        </nav>

        <script>
            document.addEventListener('DOMContentLoaded', function() {
                const html = document.documentElement;
                const wrapper = document.getElementById('acessibilidadeWrapper');
                const btnToggle = document.getElementById('btnAcessibilidadeToggle');
                const painel = document.getElementById('painelAcessibilidade');

                if (!wrapper || !btnToggle || !painel) return;

                // Abrir e fechar dropdown
                btnToggle.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const aberto = painel.classList.toggle('aberto');
                    btnToggle.setAttribute('aria-expanded', aberto ? 'true' : 'false');
                });

                document.addEventListener('click', function(e) {
                    if (!wrapper.contains(e.target)) {
                        painel.classList.remove('aberto');
                        btnToggle.setAttribute('aria-expanded', 'false');
                    }
                });

                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && painel.classList.contains('aberto')) {
                        painel.classList.remove('aberto');
                        btnToggle.setAttribute('aria-expanded', 'false');
                        btnToggle.focus();
                    }
                });

                // Controle de tamanho da fonte (baseado em % no <html> para escalar os rems)
                let escalaAtual = parseFloat(localStorage.getItem('aprimorai_font_scale')) || 100;

                function aplicarEscala(novaEscala) {
                    escalaAtual = Math.min(130, Math.max(85, novaEscala));
                    html.style.fontSize = escalaAtual + '%';
                    localStorage.setItem('aprimorai_font_scale', escalaAtual);
                }

                document.getElementById('btnFonteDiminuir').addEventListener('click', () => aplicarEscala(escalaAtual - 7.5));
                document.getElementById('btnFonteNormal').addEventListener('click', () => aplicarEscala(100));
                document.getElementById('btnFonteAumentar').addEventListener('click', () => aplicarEscala(escalaAtual + 7.5));

                // Botões alternáveis
                const opcoes = [{
                        btnId: 'btnAltoContraste',
                        classe: 'acessibilidade-contraste',
                        storageKey: 'aprimorai_contraste'
                    },
                    {
                        btnId: 'btnEscalaCinza',
                        classe: 'acessibilidade-cinza',
                        storageKey: 'aprimorai_cinza'
                    },
                    {
                        btnId: 'btnLeituraFacil',
                        classe: 'acessibilidade-leitura',
                        storageKey: 'aprimorai_leitura'
                    },
                    {
                        btnId: 'btnDestacarLinks',
                        classe: 'acessibilidade-links',
                        storageKey: 'aprimorai_links'
                    }
                ];

                function atualizarEstadoBotao(btn, ativo) {
                    btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
                    const pill = btn.querySelector('.acess-status-pill');
                    if (pill) pill.textContent = ativo ? 'ON' : 'OFF';
                }

                opcoes.forEach(function(item) {
                    const btn = document.getElementById(item.btnId);
                    if (!btn) return;

                    atualizarEstadoBotao(btn, html.classList.contains(item.classe));

                    btn.addEventListener('click', function() {
                        const ativo = html.classList.toggle(item.classe);
                        localStorage.setItem(item.storageKey, ativo ? '1' : '0');
                        atualizarEstadoBotao(btn, ativo);
                    });
                });

                // Restaurar tudo ao padrão
                document.getElementById('btnResetAcessibilidade').addEventListener('click', function() {
                    escalaAtual = 100;
                    html.style.fontSize = '';
                    localStorage.removeItem('aprimorai_font_scale');

                    opcoes.forEach(function(item) {
                        html.classList.remove(item.classe);
                        localStorage.removeItem(item.storageKey);
                        const btn = document.getElementById(item.btnId);
                        if (btn) atualizarEstadoBotao(btn, false);
                    });
                });
            });
        </script>
    <?php endif; ?>
    <main>