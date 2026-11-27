document.addEventListener("DOMContentLoaded", () => {
    const botaoFiltrar = document.querySelector("#botaoFiltrar");
    const botaoLimpar = document.querySelector("#botaoLimpar");
    const filtrodisciplina = document.querySelector("#filtrodisciplina");
    const filtroData = document.querySelector("#filtroData");
    const filtroNome = document.querySelector("#filtroNome");

    function filtrar() {
        const nome = filtroNome.value.trim().toLowerCase();
        const disciplina = filtrodisciplina.value;
        const data = filtroData.value;

        document.querySelectorAll(".atividade").forEach((atividade) => {
            const titulo = atividade.querySelector("h2")
                .textContent.trim().toLowerCase();

            const disciplinaAtividade = atividade.dataset.disciplina;
            const dataAtividade = atividade.dataset.data.split(" ")[0];

            const correspondeNome =
                nome === "" || titulo.includes(nome);

            const correspondedisciplina =
                disciplina === "" || disciplinaAtividade === disciplina;

            const correspondeData =
                data === "" || dataAtividade === data;

            atividade.hidden = !(
                correspondeNome &&
                correspondedisciplina &&
                correspondeData
            );
        });
    }

    botaoFiltrar?.addEventListener("click", filtrar);

    filtroNome?.addEventListener("input", filtrar);

    botaoLimpar?.addEventListener("click", () => {
        filtroNome.value = "";
        filtrodisciplina.value = "";
        filtroData.value = "";

        document.querySelectorAll(".atividade").forEach((atividade) => {
            atividade.hidden = false;
        });
    });
});