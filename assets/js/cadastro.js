document.addEventListener("DOMContentLoaded", function () {

    const resposta = confirm(
        "Esta turma já existe.\n\n" +
        "Deseja inserir o aluno nela?"
    );

    if (resposta) {

        document.getElementById(
            "usarTurmaExistente"
        ).value = "sim";

        document.querySelector("form").submit();

    } else {

        const turma = document.getElementById("turma");

        const novaTurma = document.getElementById("novaTurma");

        const nomeNovaTurma = document.getElementById("nomeNovaTurma");

        turma.value = "";

        novaTurma.style.display = "none";

        nomeNovaTurma.value = "";

        turma.focus();
    }

});
//================================================= -->
//ALTERNÂNCIA DOS CAMPOS DOS PERFIS -->
// ================================================= -->

document.addEventListener("DOMContentLoaded", function () {

    const radios = document.querySelectorAll(
        'input[name="perfil"]'
    );

    const perguntaAluno = document.getElementById("perguntaAluno");

    const perguntaProfessor = document.getElementById("perguntaProfessor");

    const turma = document.getElementById("turma");

    const novaTurma = document.getElementById("novaTurma");

    const nomeNovaTurma = document.getElementById("nomeNovaTurma");

    const disciplina = document.getElementById("disciplina");

    // =============================================
    // VERIFICAR PERFIL
    // =============================================

    function verificarPerfil() {

        const selecionado = document.querySelector(
            'input[name="perfil"]:checked'
        );

        if (!selecionado) return;

        // Esconder todos os campos específicos

        perguntaAluno.style.display = "none";

        perguntaProfessor.style.display = "none";

        // Desabilitar os campos

        turma.disabled = true;

        nomeNovaTurma.disabled = true;

        disciplina.disabled = true;

        // =========================================
        // ALUNO
        // =========================================

        if (selecionado.value === "Aluno") {

            perguntaAluno.style.display = "block";

            turma.disabled = false;

            verificarTurma();
        }

        // =========================================
        // PROFESSOR
        // =========================================

        else if (selecionado.value === "Professor") {

            perguntaProfessor.style.display = "block";

            disciplina.disabled = false;
        }

        // =========================================
        // GESTOR
        // =========================================

        // Não possui campos adicionais.

    }

    // =============================================
    // VERIFICAR TURMA
    // =============================================

    function verificarTurma() {

        if (turma.value === "nova") {

            novaTurma.style.display = "block";

            nomeNovaTurma.disabled = false;

        } else {

            novaTurma.style.display = "none";

            nomeNovaTurma.disabled = true;
        }

    }

    // =============================================
    // EVENTOS DOS RADIOS
    // =============================================

    radios.forEach(function (radio) {

        radio.addEventListener("change", verificarPerfil);

    });

    // =============================================
    // EVENTO DO SELECT
    // =============================================

    turma.addEventListener("change", verificarTurma);

    // =============================================
    // EXECUTAR AO ABRIR A PÁGINA
    // =============================================

    verificarPerfil();

});