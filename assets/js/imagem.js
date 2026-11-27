
const inputFoto = document.getElementById('foto');
let previewFoto = document.getElementById('previewFoto');
const mensagemFoto = document.getElementById('mensagemFoto');
const btnExcluirFoto = document.getElementById('btnExcluirFoto');

// Guardar a inicial do usuário
const inicialNome = previewFoto?.textContent.trim() || '';

// Função para exibir mensagens
function exibirMensagem(mensagem) {
    if (mensagemFoto) {
        mensagemFoto.textContent = mensagem;
    }
}

// Função para atualizar a pré-visualização
function atualizarPreview(foto) {

    if (!previewFoto) return;

    // Se já for uma imagem, apenas atualizar o src
    if (previewFoto.tagName === 'IMG') {
        previewFoto.src = foto;
    } else {

        // Se for uma div com a inicial, transformar em imagem
        const novaImagem = document.createElement('img');

        novaImagem.src = foto;
        novaImagem.id = 'previewFoto';
        novaImagem.alt = 'Foto de perfil';

        previewFoto.replaceWith(novaImagem);

        previewFoto = novaImagem;
    }
}

// Função para voltar a exibir a inicial
function exibirInicial() {
    const previewAtual = document.getElementById('previewFoto');

    if (!previewAtual) return;

    const inicial = inicialNome || '';

    const elemento = document.createElement('div');

    elemento.id = 'previewFoto';
    elemento.className = 'foto-inicial';
    elemento.textContent = inicial;

    previewAtual.replaceWith(elemento);

    previewFoto = elemento;
}

// Verificar se os elementos existem
if (inputFoto && previewFoto && mensagemFoto) {

    inputFoto.addEventListener('change', async function () {

        const arquivo = this.files[0];

        if (!arquivo) return;

        const tiposPermitidos = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!tiposPermitidos.includes(arquivo.type)) {
            exibirMensagem('Escolha uma imagem JPG, PNG ou WEBP.');
            this.value = '';
            return;
        }

        if (arquivo.size > 2 * 1024 * 1024) {
            exibirMensagem('A imagem deve ter no máximo 2 MB.');
            this.value = '';
            return;
        }

        // Criar pré-visualização temporária
        const urlTemporaria = URL.createObjectURL(arquivo);

        atualizarPreview(urlTemporaria);

        exibirMensagem('Enviando foto...');

        const dados = new FormData();
        dados.append('foto', arquivo);

        try {

            const resposta = await fetch('uploadFoto.php', {
                method: 'POST',
                body: dados,
                credentials: 'same-origin'
            });

            const texto = await resposta.text();

            let resultado;

            try {
                resultado = JSON.parse(texto);
            } catch {
                console.error('Resposta do servidor:', texto);
                throw new Error('O servidor não retornou JSON válido.');
            }

            if (!resposta.ok || !resultado.sucesso) {
                throw new Error(
                    resultado.mensagem || 'Não foi possível atualizar a foto.'
                );
            }

            // Atualizar com a imagem salva no banco
            atualizarPreview(resultado.foto);

            exibirMensagem(resultado.mensagem);

            // Criar botão de exclusão se ainda não existir
            if (!document.getElementById('btnExcluirFoto')) {

                const botao = document.createElement('button');

                botao.type = 'button';
                botao.id = 'btnExcluirFoto';
                botao.className = 'botao-excluir-foto';
                botao.innerHTML = '<i class="fa-solid fa-trash"></i> Excluir foto';

                document.querySelector('.perfil-sidebar')
                    ?.appendChild(botao);

                configurarExclusao(botao);
            }

        } catch (erro) {

            // Restaurar estado anterior após erro
            exibirMensagem(
                erro.message || 'Erro ao enviar a foto.'
            );

            console.error('Erro no upload:', erro);

        } finally {

            URL.revokeObjectURL(urlTemporaria);
            this.value = '';
        }
    });
}

// Função para excluir a foto
async function excluirFoto() {

    if (!confirm('Tem certeza que deseja excluir sua foto de perfil?')) {
        return;
    }

    exibirMensagem('Excluindo foto...');

    try {

        const resposta = await fetch('excluirFoto.php', {
            method: 'POST',
            credentials: 'same-origin'
        });

        const texto = await resposta.text();

        let resultado;

        try {
            resultado = JSON.parse(texto);
        } catch {
            console.error('Resposta do servidor:', texto);
            throw new Error('O servidor não retornou JSON válido.');
        }

        if (!resposta.ok || !resultado.sucesso) {
            throw new Error(
                resultado.mensagem || 'Não foi possível excluir a foto.'
            );
        }

        // Voltar a mostrar a inicial
        exibirInicial();

        // Remover botão de exclusão
        document.getElementById('btnExcluirFoto')?.remove();

        exibirMensagem(resultado.mensagem);

    } catch (erro) {

        exibirMensagem(
            erro.message || 'Erro ao excluir a foto.'
        );

        console.error('Erro ao excluir foto:', erro);
    }
}

// Configurar evento do botão de exclusão
function configurarExclusao(botao) {
    botao.addEventListener('click', excluirFoto);
}

if (btnExcluirFoto) {
    configurarExclusao(btnExcluirFoto);
}
