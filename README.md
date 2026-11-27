# AprimorAI — Ambiente de Aprendizagem Adaptativa e Gestão Escolar

> Plataforma educacional inteligente desenvolvida em PHP e MySQL com apoio de Inteligência Artificial generativa para tutoria estudantil, criação de conteúdos pedagógicos, análise de desempenho acadêmico e gestão escolar integrada.

---

## Sumário

- [Visão Geral](#-visão-geral)
- [Perfis e Funcionalidades](#-perfis-e-funcionalidades)
  - [Gestor Escolar](#1-gestor-escolar)
  - [Professor](#2-professor)
  - [Aluno](#3-aluno)
  - [Perfil e Conta](#4-perfil-e-conta)
- [Recursos Transversais](#-recursos-transversais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Banco de Dados](#-banco-de-dados)
- [Configuração e Execução Local (XAMPP)](#-configuração-e-execução-local-xampp)
- [Boas Práticas de Segurança](#-boas-práticas-de-segurança)
- [Autores](#-autores)

---

## Visão Geral

O **AprimorAI** centraliza o fluxo pedagógico e administrativo de instituições de ensino em três frentes — **Gestão**, **Docência** e **Aprendizagem** — combinando rotinas escolares tradicionais (turmas, disciplinas, frequência, atividades, notas e boletins) com recursos baseados em Inteligência Artificial (tutoria em tempo real com streaming, geração de planos de aula, criação de quizzes, nivelamento adaptativo e análises preditivas de desempenho).

---

## Perfis e Funcionalidades

### 1. Gestor Escolar
Localização: `app/views/gestor/`

- **Painel Institucional (`index.php`):** indicadores gerais da instituição (alunos e professores ativos, turmas, disciplinas e média geral de notas).
- **Cadastro e Situação de Usuários (`cadastro.php`, `alunos.php`, `professores.php`, `situacaoUsuario.php`):** cadastro de usuários por perfil e ativação/desativação de contas.
- **Gestão de Turmas e Disciplinas (`turmas.php`, `cadastroTurma.php`, `editarTurma.php`, `excluirTurma.php`, `editarTurmaAluno.php`, `disciplinas.php`, `editarDisciplinaProfessor.php`):** criação de turmas, enturmação de alunos e atribuição de disciplinas a professores.
- **Boletins Escolares (`boletim.php`):** consolidação de notas e pareceres pedagógicos por período letivo, com suporte ao envio de comunicações aos responsáveis.
- **Análise de Desempenho (`analise.php`, `desempenhoAluno.php`):** gráficos interativos por turma e histórico detalhado por aluno (disciplinas, bimestres, frequência e atividades), com síntese apoiada por IA.
- **Planejamento Geral com IA (`planejamento_geral.php`):** apoio estratégico com IA para o planejamento pedagógico institucional.
- **Auditoria de Incidentes IA (`incidentes.php`):** monitoramento, registro e tratamento de interações impróprias ou de risco detectadas no chat do tutor virtual, com fluxo de notificação aos responsáveis.

### 2. Professor
Localização: `app/views/professor/`

- **Painel Docente (`index.php`):** visão rápida das turmas, disciplinas e rotinas pedagógicas do professor.
- **Minhas Turmas e Frequência (`turmas.php`, `turma.php`, `frequencia.php`, `salvar_frequencia.php`):** acompanhamento de alunos por turma e registro diário de presença por disciplina.
- **Planejamento e Aulas com IA (`planejamento.php`, `aulas.php`, `criar_aulas_ia.php`):** organização do plano de ensino e geração/refinamento de aulas com IA selecionando metodologia pedagógica e disciplina.
- **Atividades e Correções (`atividades.php`, `novaAtividade.php`, `Atividade_professor.php`, `correcao.php`):** publicação de atividades para turmas, recebimento de anexos e correção com feedback e atribuição de nota.
- **Quizzes Manuais e com IA (`quizzes.php`, `criarQuiz.php`, `criar_quiz_ia.php`, `editarQuiz.php`, `excluirQuiz.php`, `aplicacaoQuiz.php`):** criação de questões objetivas manualmente ou via IA, edição e aplicação às turmas.
- **Notas, Feedbacks e Metas (`notas.php`, `feedbacks.php`, `metas.php`):** lançamento de notas, geração de feedbacks pedagógicos (via IA externa ou motor pedagógico local) e definição de metas.
- **Análise de Desempenho (`analise_desempenho.php`, `analise_individual.php`):** gráficos comparativos por turma e acompanhamento individualizado de rendimento e frequência.
- **Chat Assistente do Professor (`chat_professor.php`):** assistente conversacional com IA para apoio à prática docente.

### 3. Aluno
Localização: `app/views/aluno/`

- **Painel do Estudante (`index.php`):** resumo de disciplinas, professores vinculados, prazos de atividades e indicadores de progresso.
- **Turmas e Disciplinas (`turmas.php`, `disciplinas.php`):** visualização da turma atual, disciplinas matriculadas e conteúdos disponíveis.
- **Atividades e Entregas (`atividade.php`, `atividades.php`, `entregarAtividades.php`):** listagem de atividades pendentes/concluídas e envio de resoluções/arquivos.
- **Quizzes e Nivelamento Adaptativo (`quizzes.php`, `responderQuiz.php`, `quiz_nivelamento.php`):** realização de quizzes avaliativos e quiz diagnóstico de nivelamento gerado dinamicamente por IA.
- **Notas, Metas e Conquistas (`notas.php`, `metas.php`, `../conquista.php`):** consulta de notas por disciplina/período, acompanhamento de metas e sistema gamificado de medalhas/conquistas.
- **Tutor Virtual 24/7 com IA (`chat_aluno.php`):** chat educacional com respostas em tempo real via *Server-Sent Events* (SSE), renderização em Markdown e camada dupla de auditoria de segurança (expressões regulares + classificador via IA) para registro de incidentes.

### 4. Perfil e Conta
Localização: `app/views/perfil/`

- Visualização e edição de dados cadastrais (`perfil.php`, `editarPerfil.php`).
- Gerenciamento de foto de perfil (`uploadFoto.php`, `excluirFoto.php`).
- Encerramento seguro de sessão (`logout.php`).

---

## Recursos Transversais

- **Autenticação Dual (`login.php`, `loginGoogle.php`):** acesso tradicional por e-mail/senha (`password_hash` / `password_verify`) e login via **Google Sign-In / OAuth 2.0** validado pelo endpoint `oauth2.googleapis.com/tokeninfo`.
- **Controle de Acesso e Sessão (`assets/templates/header.php`, `assets/templates/verificarSession.php`):** validação automática do perfil de acesso (`Gestor`, `Professor`, `Aluno`) conforme o diretório acessado e expiração automática por inatividade (30 minutos).
- **Conformidade com a LGPD (`config/conexao.php`, `app/models/privacidade.php`, `aceitar_termos.php`):**
  - Criptografia `AES-256-CBC` (OpenSSL) para proteção de dados sensíveis armazenados no banco e mascaramento de CPF na interface.
  - Exibição obrigatória do modal de **Política de Privacidade e Termos de Uso** no primeiro acesso, com registro de aceite na tabela `usuarios`.
- **Acessibilidade Web (`assets/templates/header.php`):** painel flutuante no cabeçalho com persistência em `localStorage` oferecendo:
  - Ajuste de escala de fonte (`A-`, `A`, `A+`, de 85% a 130%);
  - Modo de alto contraste;
  - Escala de cinza;
  - Espaçamento de leitura;
  - Destaque de links e botões.

---

## Tecnologias Utilizadas

| Camada | Tecnologias e Bibliotecas |
| :--- | :--- |
| **Back-end** | PHP (MySQLi e PDO), extensões `cURL` e `OpenSSL` |
| **Banco de Dados** | MySQL / MariaDB (`utf8mb4`) |
| **Front-end** | HTML5, CSS3, JavaScript (Vanilla), Tailwind CSS (CDN), Google Fonts (`Plus Jakarta Sans`, `Ubuntu`), Font Awesome 6 |
| **Visualização & Conteúdo** | Chart.js 4 (gráficos de desempenho e frequência), Marked.js (renderização Markdown no chat) |
| **Inteligência Artificial** | API Groq (`https://api.groq.com/openai/v1/chat/completions`), modelos `openai/gpt-oss-120b` e `llama-3.3-70b-versatile` |
| **Autenticação Externa** | Google OAuth 2.0 (`id_token`) |

---

## Estrutura do Projeto

```text
PROJETO/
├── index.php                     # Landing page institucional da plataforma AprimorAI
├── login.php                     # Tela de autenticação (credenciais e Google)
├── loginGoogle.php               # Endpoint de validação do token Google OAuth
├── config/
│   ├── .env                      # Variáveis de ambiente locais (banco e integrações)
│   ├── db_connect.php            # Conexão MySQLi (função conectar())
│   ├── Database.php              # Classe de conexão PDO
│   └── conexao.php               # Utilitários de criptografia AES-256-CBC e mascaramento (LGPD)
├── assets/
│   ├── css/                      # Folhas de estilo (landing page e sistema interno)
│   ├── img/                      # Logotipos, ilustrações SVG e imagens padrão
│   ├── js/                       # Scripts de chat, quiz, atividades, desempenho e cadastro
│   └── templates/
│       ├── header.php            # Cabeçalho dinâmico por perfil + painel de acessibilidade
│       ├── footer.php            # Rodapé institucional
│       └── verificarSession.php  # Controle de expiração de sessão por inatividade
└── app/
    ├── controllers/
    │   └── UsuarioController.php # Fluxo de registro/controlador de usuários
    ├── models/                   # Modelos de domínio (Aluno, Atividade, Aula, Desempenho, Disciplina, Interacao, Meta, Perfil, Professor, Turma, Usuario, privacidade)
    └── views/
        ├── conquista.php         # Painel de medalhas e conquistas do aluno
        ├── aluno/                # Telas e endpoints do perfil Aluno
        ├── professor/            # Telas e endpoints do perfil Professor
        ├── gestor/               # Telas e endpoints do perfil Gestor
        └── perfil/               # Gestão de perfil pessoal e logout
```

---

## Banco de Dados

O sistema conecta-se ao banco MySQL denominado **`sistema_escolar`** (charset `utf8mb4`). Entre as principais tabelas referenciadas pela aplicação estão:

- **Estrutura e Usuários:** `instituicoes`, `usuarios`, `responsaveis`, `turmas`, `disciplinas`
- **Rotina Acadêmica:** `aulas`, `atividades`, `atividadesturmas`, `entregas_atividades`, `correcoes`, `notas`, `frequencias`, `arquivos`
- **Avaliações e Gamificação:** `quizzes`, `questoes`, `alternativas`, `aplicacoes_quizzes`, `tentativas`, `respostas`, `nivelamento`, `perfis_aprendizagem`, `metas`, `conquistas`
- **IA, Relatórios e Segurança:** `planejamentos_ia`, `analises_turmas_ia`, `feedbacks_boletim`, `incidentes_ia`

---

## Configuração e Execução Local (XAMPP)

### 1. Pré-requisitos
- **XAMPP** (ou servidor Apache + PHP 8.x + MySQL/MariaDB).
- Extensões PHP habilitadas no `php.ini`:
  - `mysqli` e `pdo_mysql`
  - `curl` (necessária para integração com a API Groq e validação do Google OAuth)
  - `openssl` (necessária para criptografia de dados LGPD)

### 2. Instalação dos Arquivos
1. Coloque o diretório do projeto dentro do `htdocs` do XAMPP mantendo o caminho esperado pelas rotas absolutas (`/mariag/PROJETO`):
   ```text
   C:\xampp\htdocs\mariag\PROJETO
   ```
2. Inicie os serviços **Apache** e **MySQL** no painel do XAMPP.

### 3. Banco de Dados e Variáveis de Ambiente
1. Crie o banco de dados `sistema_escolar` no phpMyAdmin / MySQL com codificação `utf8mb4_unicode_ci` e importe o schema correspondente do projeto.
2. Revise o arquivo `config/.env` e as definições em `config/db_connect.php` com as credenciais do seu ambiente:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=
   DB_NAME=sistema_escolar
   GOOGLE_CLIENT_ID=seu_google_client_id
   ```
3. Configure a variável de ambiente **`GROQ_API_KEY`** (ou ajuste a configuração nos módulos de IA) para habilitar a geração de aulas, quizzes, nivelamento, planejamentos, análises e o chat tutor.
4. Para testar o envio de notificações por e-mail em `boletim.php` e `incidentes.php`, configure as credenciais SMTP institucionais da escola.

### 4. Acesso no Navegador
Acesse a aplicação em:
```text
http://localhost/mariag/PROJETO/
```

---

## Boas Práticas de Segurança

Antes de publicar o projeto em repositórios públicos ou ambientes de produção:
- **Não versione credenciais reais:** mantenha `config/.env` fora do controle de versão (`.gitignore`) e remova quaisquer chaves de API, senhas de app de e-mail ou chaves de criptografia literais presentes no código-fonte, carregando-as exclusivamente via variáveis de ambiente.
- **HTTPS obrigatório em produção:** para uso do Google Sign-In e proteção de sessões/dados acadêmicos (LGPD).
- **Revise arquivos auxiliares/duplicados:** existem cópias de backup com sufixo `(1)` em `app/models/`, `app/controllers/` e `config/` que podem ser higienizadas antes do deploy.

---

## Autores

Desenvolvido por:
- **Samuel Silva Tironi**
- **Danielle Alves Lima**
- **Maria Gabriela Pieri de Lima**

---
*AprimorAI — v1.0 © 2026*
