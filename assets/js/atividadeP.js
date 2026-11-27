
/* =====================================================
   FILTROS E ORDENAÇÃO DAS ATIVIDADES - PROFESSOR
===================================================== */

const filtroNome = document.getElementById('filtroNome');
const filtroTurma = document.getElementById('filtroTurma');
const filtroDisciplina = document.getElementById('filtroDisciplina');
const filtroPrazo = document.getElementById('filtroPrazo');
const ordenarAtividades = document.getElementById('ordenarAtividades');

const listaAtividades = document.querySelector('.lista-atividades');

const cards = listaAtividades
    ? Array.from(listaAtividades.querySelectorAll('.item-atividade'))
    : [];

const nenhumaEncontrada = document.getElementById('nenhumaEncontrada');

const botaoFiltrar = document.getElementById('botaoFiltrar');
const botaoLimpar = document.getElementById('botaoLimpar');


/* =====================================================
   CONVERTER DATA
===================================================== */

function converterData(data) {

    if (!data) {
        return null;
    }

    const resultado = new Date(data.replace(' ', 'T'));

    return isNaN(resultado.getTime()) ? null : resultado;
}


/* =====================================================
   OBTER DATA SEM HORÁRIO
===================================================== */

function obterDataSemHorario(data) {

    return new Date(
        data.getFullYear(),
        data.getMonth(),
        data.getDate()
    );
}


/* =====================================================
   FILTRAR DISCIPLINAS CONFORME TURMA
===================================================== */

function atualizarDisciplinas() {

    if (!filtroTurma || !filtroDisciplina) {
        return;
    }

    const turmaSelecionada = filtroTurma.value;

    const opcoes = Array.from(filtroDisciplina.options);

    opcoes.forEach(opcao => {

        if (opcao.value === '') {
            opcao.hidden = false;
            return;
        }

        const turmaDisciplina = opcao.dataset.turma;

        const pertenceTurma =
            turmaSelecionada === '' ||
            turmaDisciplina === turmaSelecionada;

        opcao.hidden = !pertenceTurma;

        if (!pertenceTurma && opcao.selected) {
            filtroDisciplina.value = '';
        }

    });

}


/* =====================================================
   FILTRAR ATIVIDADES
===================================================== */

function filtrarAtividades() {

    if (!listaAtividades) {
        return;
    }

    const nome = filtroNome
        ? filtroNome.value.trim().toLocaleLowerCase('pt-BR')
        : '';

    const turma = filtroTurma ? filtroTurma.value : '';
    const disciplina = filtroDisciplina ? filtroDisciplina.value : '';
    const prazo = filtroPrazo ? filtroPrazo.value : '';

    const agora = new Date();
    const hoje = obterDataSemHorario(agora);

    const limite7Dias = new Date(hoje);
    limite7Dias.setDate(limite7Dias.getDate() + 7);

    const limite30Dias = new Date(hoje);
    limite30Dias.setDate(limite30Dias.getDate() + 30);

    let quantidadeVisivel = 0;

    cards.forEach(card => {

        const titulo = (card.dataset.titulo || '')
            .toLocaleLowerCase('pt-BR');

        const turmaAtividade = card.dataset.turma || '';
        const disciplinaAtividade = card.dataset.disciplina || '';

        const dataEntrega = converterData(card.dataset.entrega);

        /* FILTRO POR NOME */

        const correspondeNome = titulo.includes(nome);

        /* FILTRO POR TURMA */

        const correspondeTurma =
            turma === '' || turmaAtividade === turma;

        /* FILTRO POR DISCIPLINA */

        const correspondeDisciplina =
            disciplina === '' || disciplinaAtividade === disciplina;

        /* FILTRO POR PRAZO */

        let correspondePrazo = true;

        if (prazo !== '') {

            if (prazo === 'sem-prazo') {

                correspondePrazo = !dataEntrega;

            } else if (!dataEntrega) {

                correspondePrazo = false;

            } else {

                const dataEntregaSemHorario =
                    obterDataSemHorario(dataEntrega);

                switch (prazo) {

                    case 'hoje':

                        correspondePrazo =
                            dataEntregaSemHorario.getTime() === hoje.getTime();

                        break;

                    case '7dias':

                        correspondePrazo =
                            dataEntregaSemHorario >= hoje &&
                            dataEntregaSemHorario <= limite7Dias;

                        break;

                    case '30dias':

                        correspondePrazo =
                            dataEntregaSemHorario >= hoje &&
                            dataEntregaSemHorario <= limite30Dias;

                        break;

                    case 'vencido':

                        correspondePrazo = dataEntrega < agora;

                        break;

                }
            }
        }

        /* EXIBIR OU OCULTAR */

        const mostrar =
            correspondeNome &&
            correspondeTurma &&
            correspondeDisciplina &&
            correspondePrazo;

        card.style.display = mostrar ? '' : 'none';

        if (mostrar) {
            quantidadeVisivel++;
        }

    });

    /* MENSAGEM SEM RESULTADOS */

    if (nenhumaEncontrada) {

        nenhumaEncontrada.style.display =
            quantidadeVisivel === 0 ? 'block' : 'none';

    }

    ordenarCards();
}


/* =====================================================
   ORDENAÇÃO DOS CARDS
===================================================== */

function ordenarCards() {

    if (!listaAtividades || !ordenarAtividades) {
        return;
    }

    const ordem = ordenarAtividades.value;

    const cardsOrdenados = [...cards];

    cardsOrdenados.sort((a, b) => {

        const tituloA = a.dataset.titulo || '';
        const tituloB = b.dataset.titulo || '';

        const entregaA = converterData(a.dataset.entrega);
        const entregaB = converterData(b.dataset.entrega);

        const criacaoA = converterData(a.dataset.criacao);
        const criacaoB = converterData(b.dataset.criacao);

        switch (ordem) {

            case 'proxima':

                if (!entregaA && !entregaB) return 0;
                if (!entregaA) return 1;
                if (!entregaB) return -1;

                return entregaA - entregaB;

            case 'distante':

                if (!entregaA && !entregaB) return 0;
                if (!entregaA) return 1;
                if (!entregaB) return -1;

                return entregaB - entregaA;

            case 'az':

                return tituloA.localeCompare(tituloB, 'pt-BR');

            case 'za':

                return tituloB.localeCompare(tituloA, 'pt-BR');

            case 'antigas':

                if (!criacaoA && !criacaoB) return 0;
                if (!criacaoA) return 1;
                if (!criacaoB) return -1;

                return criacaoA - criacaoB;

            case 'recentes':

                if (!criacaoA && !criacaoB) return 0;
                if (!criacaoA) return 1;
                if (!criacaoB) return -1;

                return criacaoB - criacaoA;

            default:

                return 0;
        }

    });

    cardsOrdenados.forEach(card => {
        listaAtividades.appendChild(card);
    });

}


/* =====================================================
   EVENTOS DOS FILTROS
===================================================== */

if (botaoFiltrar) {
    botaoFiltrar.addEventListener('click', filtrarAtividades);
}

if (filtroNome) {
    filtroNome.addEventListener('input', filtrarAtividades);
}

if (filtroTurma) {

    filtroTurma.addEventListener('change', () => {

        atualizarDisciplinas();
        filtrarAtividades();

    });

}

if (filtroDisciplina) {
    filtroDisciplina.addEventListener('change', filtrarAtividades);
}

if (filtroPrazo) {
    filtroPrazo.addEventListener('change', filtrarAtividades);
}

if (ordenarAtividades) {
    ordenarAtividades.addEventListener('change', ordenarCards);
}


/* =====================================================
   BOTÃO MOSTRAR TODAS
===================================================== */

if (botaoLimpar) {

    botaoLimpar.addEventListener('click', () => {

        if (filtroNome) filtroNome.value = '';
        if (filtroTurma) filtroTurma.value = '';
        if (filtroDisciplina) filtroDisciplina.value = '';
        if (filtroPrazo) filtroPrazo.value = '';

        if (ordenarAtividades) {
            ordenarAtividades.value = 'recentes';
        }

        atualizarDisciplinas();
        filtrarAtividades();

    });

}


/* =====================================================
   MENU LATERAL
===================================================== */

const botaoMenu = document.getElementById('botaoMenu');
const menuDisciplinas = document.getElementById('menuDisciplinas');
const fecharMenu = document.getElementById('fecharMenu');
const fundoMenu = document.getElementById('fundoMenu');


if (botaoMenu && menuDisciplinas && fundoMenu) {

    botaoMenu.addEventListener('click', () => {

        menuDisciplinas.classList.add('aberto');
        fundoMenu.classList.add('aberto');

    });

}


function fecharMenuDisciplinas() {

    if (menuDisciplinas) {
        menuDisciplinas.classList.remove('aberto');
    }

    if (fundoMenu) {
        fundoMenu.classList.remove('aberto');
    }

}


if (fecharMenu) {
    fecharMenu.addEventListener('click', fecharMenuDisciplinas);
}

if (fundoMenu) {
    fundoMenu.addEventListener('click', fecharMenuDisciplinas);
}


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

atualizarDisciplinas();
