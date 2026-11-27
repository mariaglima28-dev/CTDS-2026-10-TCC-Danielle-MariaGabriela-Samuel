
// =====================================================
// ELEMENTOS
// =====================================================

const containerQuestoes = document.getElementById("containerQuestoes");

const botaoAdicionarQuestao = document.getElementById("adicionarQuestao");

const finalidade = document.getElementById("finalidade");
const grupoNivel = document.getElementById("grupoNivel");
const nivelInicial = document.getElementById("nivelInicial");

let indiceQuestao = containerQuestoes.querySelectorAll(".questao-item").length;

// =====================================================
// FINALIDADE E NÍVEL
// =====================================================

function atualizarFinalidade() {

    if (finalidade.value === "Nivelamento") {

        grupoNivel.style.display = "none";
        nivelInicial.value = "";

    } else {

        grupoNivel.style.display = "block";
    }
}

finalidade.addEventListener("change", atualizarFinalidade);

// =====================================================
// CRIAR ALTERNATIVA
// =====================================================

function criarAlternativa(indiceQ, indiceA) {

    return `
        <div class="alternativa-item">

            <div class="input-group">

                <label>Texto da alternativa</label>

                <input
                    type="text"
                    name="questoes[${indiceQ}][alternativas][${indiceA}][texto]"
                    placeholder="Digite a alternativa..."
                    maxlength="65535"
                >

            </div>

            <label>
                <input
                    type="checkbox"
                    class="alternativa-correta"
                    name="questoes[${indiceQ}][alternativas][${indiceA}][correta]"
                    value="1"
                >

                Alternativa correta
            </label>

            <button
                type="button"
                class="remover-alternativa"
            >
                Remover alternativa
            </button>

        </div>
    `;
}

// =====================================================
// ATUALIZAR NOMES DOS CAMPOS
// =====================================================

function atualizarIndices() {

    const questoes = containerQuestoes.querySelectorAll(".questao-item");

    questoes.forEach((questao, indiceQ) => {

        questao.dataset.index = indiceQ;

        questao.querySelector(".tituloQuestao").textContent =
            `Questão ${indiceQ + 1}`;

        questao.querySelectorAll("[name]").forEach(campo => {

            const nomeAntigo = campo.name;

            const nomeNovo = nomeAntigo.replace(
                /^questoes\[\d+\]/,
                `questoes[${indiceQ}]`
            );

            campo.name = nomeNovo;
        });

    });

    indiceQuestao = questoes.length;
}

// =====================================================
// ATUALIZAR TIPO DA QUESTÃO
// =====================================================

function atualizarTipo(questao) {

    const tipo = questao.querySelector(".tipo-questao").value;

    const grupo = questao.querySelector(".grupoAlternativas");

    const orientacao = questao.querySelector(".orientacaoCorreta");

    const campos = grupo.querySelectorAll(
        ".containerAlternativas input"
    );

    if (tipo === "Dissertativa") {

        grupo.style.display = "none";

        campos.forEach(campo => {
            campo.disabled = true;
            campo.required = false;
        });

        return;
    }

    grupo.style.display = "block";

    campos.forEach(campo => {

        campo.disabled = false;

        if (campo.type === "text") {
            campo.required = true;
        }

    });

    if (tipo === "Objetiva") {

        orientacao.textContent =
            "Marque somente uma alternativa correta.";

    } else {

        orientacao.textContent =
            "Marque todas as alternativas corretas.";
    }
}

// =====================================================
// ADICIONAR QUESTÃO
// =====================================================

botaoAdicionarQuestao.addEventListener("click", () => {

    const indice = indiceQuestao;

    const novaQuestao = document.createElement("div");

    novaQuestao.className = "questao-item";
    novaQuestao.dataset.index = indice;

    novaQuestao.innerHTML = `

        <hr>

        <h4 class="tituloQuestao">
            Questão ${indice + 1}
        </h4>

        <button type="button" class="remover-questao">
            Remover questão
        </button>

        <div class="input-group">

            <label>Enunciado</label>

            <textarea
                name="questoes[${indice}][enunciado]"
                rows="3"
                placeholder="Digite o enunciado..."
                required
            ></textarea>

        </div>

        <div class="input-group">

            <label>Tipo de questão</label>

            <select
                class="tipo-questao"
                name="questoes[${indice}][tipo]"
                required
            >

                <option value="Objetiva">Objetiva</option>
                <option value="Dissertativa">Dissertativa</option>
                <option value="Múltipla escolha">Múltipla escolha</option>

            </select>

        </div>

        <div class="input-group">

            <label>Pontuação (0 a 1)</label>

            <input
                type="number"
                name="questoes[${indice}][pontuacao]"
                min="0"
                max="1"
                step="0.01"
                value="1.00"
                required
            >

        </div>

        <div class="grupoAlternativas">

            <h5>Alternativas</h5>

            <p class="orientacaoCorreta">
                Marque somente uma alternativa correta.
            </p>

            <div class="containerAlternativas">

                ${criarAlternativa(indice, 0)}
                ${criarAlternativa(indice, 1)}

            </div>

            <button type="button" class="adicionar-alternativa">
                + Adicionar alternativa
            </button>

        </div>
        <div class="input-group">

        <label>Imagem da questão (opcional)</label>

        <input
            type="file"
            name="questoes[${indice}][imagem]"
            accept="image/jpeg, image/png, image/webp"
            class="imagem-questao"
        >

        <img
            class="preview-imagem"
            style="display: none; max-width: 250px; margin-top: 10px;"
            alt="Prévia da imagem"
        >

    </div>
    `;

    containerQuestoes.appendChild(novaQuestao);

    atualizarTipo(novaQuestao);

    indiceQuestao++;
});

// =====================================================
// EVENTOS DAS QUESTÕES E ALTERNATIVAS
// =====================================================

containerQuestoes.addEventListener("change", (evento) => {

    if (evento.target.classList.contains("tipo-questao")) {

        const questao = evento.target.closest(".questao-item");

        atualizarTipo(questao);
    }
});

containerQuestoes.addEventListener("click", (evento) => {

    const questao = evento.target.closest(".questao-item");

    if (!questao) return;

    // ---------------------------------------------
    // REMOVER QUESTÃO
    // ---------------------------------------------

    if (evento.target.classList.contains("remover-questao")) {

        questao.remove();

        atualizarIndices();
    }

    // ---------------------------------------------
    // ADICIONAR ALTERNATIVA
    // ---------------------------------------------

    if (evento.target.classList.contains("adicionar-alternativa")) {

        const container = questao.querySelector(".containerAlternativas");

        const indiceQ = Array.from(
            containerQuestoes.querySelectorAll(".questao-item")
        ).indexOf(questao);

        const indiceA = container.querySelectorAll(
            ".alternativa-item"
        ).length;

        container.insertAdjacentHTML(
            "beforeend",
            criarAlternativa(indiceQ, indiceA)
        );

        atualizarIndices();

        atualizarTipo(questao);
    }

    // ---------------------------------------------
    // REMOVER ALTERNATIVA
    // ---------------------------------------------

    if (evento.target.classList.contains("remover-alternativa")) {

        const alternativas = questao.querySelectorAll(
            ".alternativa-item"
        );

        if (alternativas.length <= 2) {

            alert("A questão precisa ter pelo menos duas alternativas.");
            return;
        }

        evento.target.closest(".alternativa-item").remove();

        atualizarIndices();
    }

});

// =====================================================
// INICIALIZAR QUESTÕES EXISTENTES
// =====================================================

containerQuestoes.querySelectorAll(".questao-item").forEach(questao => {

    atualizarTipo(questao);

});

// =====================================================
// VALIDAÇÃO ANTES DO ENVIO
// =====================================================

document.getElementById("formQuiz").addEventListener("submit", function(evento) {

    const questoes = containerQuestoes.querySelectorAll(".questao-item");

    if (questoes.length === 0) {

        evento.preventDefault();

        alert("Adicione pelo menos uma questão.");

        return;
    }

    for (const questao of questoes) {

        const tipo = questao.querySelector(".tipo-questao").value;

        if (tipo === "Dissertativa") {
            continue;
        }

        const alternativas = questao.querySelectorAll(
            ".alternativa-item"
        );

        const corretas = questao.querySelectorAll(
            ".alternativa-correta:checked"
        );

        if (alternativas.length < 2) {

            evento.preventDefault();

            alert("Cada questão precisa ter pelo menos duas alternativas.");

            return;
        }

        if (tipo === "Objetiva" && corretas.length !== 1) {

            evento.preventDefault();

            alert("Marque exatamente uma alternativa correta nas questões objetivas.");

            return;
        }

        if (tipo === "Múltipla escolha" && corretas.length < 1) {

            evento.preventDefault();

            alert("Marque pelo menos uma alternativa correta nas questões de múltipla escolha.");

            return;
        }
    }

});
document.addEventListener("change", function (event) {

    if (!event.target.classList.contains("imagem-questao")) {
        return;
    }

    const input = event.target;
    const container = input.closest(".input-group");
    const preview = container.querySelector(".preview-imagem");

    if (input.files && input.files[0]) {

        preview.src = URL.createObjectURL(input.files[0]);
        preview.style.display = "block";

    } else {

        preview.src = "";
        preview.style.display = "none";

    }
});

document.getElementById("finalidade").addEventListener("change", function () {

    const grupoNivel = document.getElementById("grupoNivel");

    if (this.value === "Nivelamento") {
        grupoNivel.style.display = "none";
        document.getElementById("nivelInicial").value = "";
    } else {
        grupoNivel.style.display = "";
    }

});

function alternarDestinatario() {

    const tipo = document.querySelector(
        'input[name="tipoDestinatario"]:checked'
    );

    const grupoAlunos = document.getElementById("grupoAlunos");

    if (!tipo || !grupoAlunos) {
        return;
    }

    grupoAlunos.style.display =
        tipo.value === "alunos" ? "block" : "none";
}
