document.addEventListener("DOMContentLoaded", function () {

    // Preencher disciplina ao selecionar professor
    const selectProfessor = document.getElementById("idProfessor");
    const campoDisciplina = document.getElementById("disciplina");

    selectProfessor.addEventListener("change", function () {

        const opcao = this.options[this.selectedIndex];

        campoDisciplina.value = opcao.getAttribute("data-disciplina") || "";

    });

});