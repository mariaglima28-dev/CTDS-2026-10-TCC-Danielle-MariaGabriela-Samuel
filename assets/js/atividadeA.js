
/* =====================================================
   FILTROS E ORDENAÇÃO DAS ATIVIDADES - ALUNO
===================================================== */

const filtroNome = document.getElementById('filtroNome');
const filtroStatus = document.getElementById('filtroStatus');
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
   FILTRAR ATIVIDADES
===================================================== */

function filtrarAtividades() {

    if (!listaAtividades) {
        return;
    }

    const nome = filtroNome
        ? filtroNome.value.trim().toLocaleLowerCase('pt-BR')
        : '';

    const status = filtroStatus ? filtroStatus.value : '';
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

        const statusAtividade = card.dataset.status || '';

        const dataEntrega = converterData(card.dataset.entrega);

        /* FILTRO POR NOME */

        const correspondeNome = titulo.includes(nome);

        /* FILTRO POR STATUS */

        const correspondeStatus =
            status === '' || statusAtividade === status;

        /* FILTRO POR PRAZO */

        let correspondePrazo = true;

        if (prazo !== '') {

            if (!dataEntrega) {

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
            correspondeStatus &&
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

if (filtroStatus) {
    filtroStatus.addEventListener('change', filtrarAtividades);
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
        if (filtroStatus) filtroStatus.value = '';
        if (filtroPrazo) filtroPrazo.value = '';

        if (ordenarAtividades) {
            ordenarAtividades.value = 'proxima';
        }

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
