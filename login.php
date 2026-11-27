<?php
// Se necessário, inclua a lógica de processamento do formulário/sessão no topo
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AprimorAI - Login</title>

    <!-- Fontes Google: Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- FontAwesome para Ícones -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#c0576f',
                        'primary-hover': '#a8485e',
                        secondary: '#8daec3',
                        'secondary-hover': '#7398b0',
                        'bg-main': '#ffe4c4',
                        'bg-cream': '#fff8f0',
                        'bg-card': '#ffffff',
                        'bg-accent': '#daf0f2',
                        'text-dark': '#2d3748',
                        'text-muted': '#64748b',
                        'border-color': '#f0e2d5'
                    },
                    fontFamily: {
                        sans: ['Plus Jakarta Sans', 'sans-serif'],
                    }
                }
            }
        }
    </script>

    <style>
        :root {
            --primary: #c0576f;
            --primary-hover: #a8485e;
            --secondary: #8daec3;
            --secondary-hover: #7398b0;
            --bg-main: #ffe4c4;
            --bg-card: #ffffff;
            --bg-accent: #daf0f2;
            --text-dark: #2d3748;
            --text-muted: #64748b;
            --border-color: #f0e2d5;
        }

        body {
            background-color: var(--bg-main);
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: var(--text-dark);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .banner {
            height: 42px;
            width: 100%;
            background-color: #8daec3;
            display: flex;
            align-items: center;
            padding-left: 1.5rem;
        }

        .banner img {
            width: 20%;
            max-width: 180px;
            height: auto;
            display: block;
        }

        footer {
            background-color: #cc8797;
            color: #ffffff;
            position: relative;
            overflow: hidden;
        }

        .imagem-canto-esq,
        .imagem-canto-dir {
            position: absolute;
            bottom: 0;
            width: 180px;
            max-width: 25%;
            height: auto;
            pointer-events: none;
            z-index: 1;
        }

        .imagem-canto-esq { left: 0; }
        .imagem-canto-dir { right: 0; }
        .bg-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    object-fit: cover;
    z-index: -1;
}
    </style>
</head>
<body class="bg-bg-main min-h-screen flex flex-col justify-between">
    <img src="assets/img/tela_login_aprimorai.svg" class="bg-canvas" alt="Background Canvas">
    <!-- Conteúdo Principal / Card de Autenticação -->
    <main class="flex-1 flex items-center justify-center p-4 sm:p-6 my-auto">
        <div class="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-rose-100 max-w-md w-full space-y-6 text-center">
            
            <!-- Cabeçalho do Card -->
            <div class="space-y-2">
                <div class="inline-flex items-center space-x-2 bg-rose-50 text-primary px-4 py-1 rounded-full text-xs font-bold border border-rose-200">
                    <i class="fa-solid fa-lock text-primary"></i>
                    <span>Acesso Restrito</span>
                </div>
                <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">
                    Bem-vindo(a) ao <span class="text-primary">AprimorAI</span>
                </h2>
                <p class="text-xs sm:text-sm text-slate-500">
                    Insira suas credenciais para acessar o sistema.
                </p>
            </div>

            <!-- Exibição Dinâmica de Erro via PHP -->
            <?php if (!empty($erro)): ?>
                <div class="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-2xl text-xs font-semibold flex items-center justify-start space-x-2.5 text-left shadow-xs">
                    <i class="fa-solid fa-circle-exclamation text-rose-500 text-base shrink-0"></i>
                    <span><?php echo $erro; ?></span>
                </div>
            <?php endif; ?>

            <!-- Botão / Widget Google Sign-In -->
            <div class="flex flex-col items-center justify-center space-y-4 pt-2 border-t border-slate-100">
                <div id="g_id_onload" 
                     data-client_id="949242625796-3tqep1q9beie1cn0ivjd32i7o7isb6kn.apps.googleusercontent.com" 
                     data-callback="handleCredentialResponse">
                </div>
                <div class="g_id_signin flex justify-center" 
                     data-type="standard"
                     data-size="large"
                     data-theme="outline"
                     data-text="sign_in_with"
                     data-shape="pill"
                     data-logo_alignment="left">
                </div>
            </div>

            <p class="text-[11px] text-slate-400">
                Ao entrar, você concorda com os termos de uso e privacidade da plataforma.
            </p>
        </div>
    </main>


    <script src="https://accounts.google.com/gsi/client" async defer></script>
    <script src="assets/js/script.js"></script>
</body>
</html>