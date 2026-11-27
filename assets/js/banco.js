// Base de conhecimento local usada automaticamente quando a IA estiver indisponível
const BANCO_CONHECIMENTO = [
    {
        disciplina: "Biologia",
        topico: "Citologia, Fotossíntese e Ecologia",
        palavrasChave: [
            "biologia", "celula", "celulas", "eucarionte", "procarionte",
            "fotossintese", "dna", "rna", "genetica", "ecologia", "mitocondria",
            "evolucao", "seres vivos", "sistema", "corpo humano"
        ],
        resposta: `### 🧬 Guia Rápido de Biologia

Aqui estão os conceitos fundamentais mais cobrados em **Biologia**:

1. **Citologia (Estudo das Células):**
   * **Procariontes:** Não possuem núcleo organizado (carioteca); o disciplinal genético fica disperso no citoplasma (ex.: bactérias).
   * **Eucariontes:** Possuem núcleo delimitado por membrana e organelas membranosas como mitocôndrias, complexo golgiense e retículo endoplasmático (ex.: animais, plantas, fungos).

2. **Bioenergética (Fotossíntese e Respiração Celular):**
   * **Fotossíntese:** Converte energia luminosa, água ($H_2O$) e gás carbônico ($CO_2$) em glicose e oxigênio ($O_2$) nos cloroplastos.
   * **Respiração Celular:** Quebra a glicose na presença de oxigênio nas mitocôndrias para gerar energia na forma de **ATP**.

3. **Genética e Evolução:**
   * **DNA** armazena a informação hereditária; **RNA** atua na síntese de proteínas.
   * **Seleção Natural (Darwin):** Indivíduos com características mais adaptadas ao ambiente têm maior chance de sobreviver e deixar descendentes.`
    },
    {
        disciplina: "Biologia",
        topico: "Fotossíntese",
        palavrasChave: ["fotossintese", "clorofila", "cloroplasto", "planta", "plantas", "glicose", "luz"],
        resposta: `### 🌱 Como funciona a Fotossíntese?

A **fotossíntese** é o processo pelo qual plantas, algas e cianobactérias produzem seu próprio alimento a partir da luz solar.

* **Equação Geral:**
  $$6CO_2 + 6H_2O + \\text{Luz} \\rightarrow C_6H_{12}O_6 + 6O_2$$

* **Etapas principais:**
  1. **Fase Clara (Fotoquímica):** Ocorre nos tilacoides do cloroplasto. A clorofila absorve a luz solar, quebra moléculas de água (fotólise) liberando $O_2$ e produz ATP e NADPH.
  2. **Fase Escura (Ciclo de Calvin):** Ocorre no estroma do cloroplasto. Utiliza o $CO_2$, o ATP e o NADPH para sintetizar **glicose**.`
    },
    {
        disciplina: "Matemática",
        topico: "Cálculo, Derivadas e Fórmula de Taylor",
        palavrasChave: ["matematica", "taylor", "derivada", "derivadas", "limite", "limites", "calculo", "funcao"],
        resposta: `### 📐 Fórmula de Taylor e Derivadas

A **Fórmula de Taylor** aproxima uma função diferenciável $f(x)$ em torno de um ponto $a$ usando um polinômio formado por suas derivadas:

$$P_n(x) = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2 + \\dots + \\frac{f^{(n)}(a)}{n!}(x - a)^n$$

* **Passo a passo para aplicar:**
  1. Escolha o ponto central $a$ (quando $a = 0$, chama-se **Série de Maclaurin**).
  2. Calcule a função $f(a)$ e suas derivadas sucessivas $f'(a), f''(a), f'''(a)$.
  3. Substitua os valores na fórmula até o grau $n$ pedido no exercício.`
    },
    {
        disciplina: "Língua Portuguesa",
        topico: "Redação Dissertativa-Argumentativa ENEM",
        palavrasChave: ["portugues", "lingua portuguesa", "redacao", "enem", "nota 1000", "intervencao", "dissertativa", "texto"],
        resposta: `### ✍️ Estrutura da Redação Nota 1000 (ENEM)

Um texto dissertativo-argumentativo eficiente divide-se em **4 parágrafos**:

1. **Introdução (5 a 7 linhas):**
   * Apresente um repertório sociocultural (citação, dado histórico ou filme).
   * Conecte o repertório ao tema e apresente sua **tese** com dois argumentos claros.
2. **Desenvolvimento 1 (7 a 9 linhas):**
   * Retome o 1º argumento da tese, aprofunde a causa do problema e comprove com um exemplo ou dado.
3. **Desenvolvimento 2 (7 a 9 linhas):**
   * Desenvolva o 2º argumento seguindo a mesma estrutura lógica e usando conectivos interparágrafos (*Além disso, Ademais, Outrossim*).
4. **Conclusão / Proposta de Intervenção (6 a 8 linhas):**
   * Deve conter obrigatoriamente **5 elementos**: **Agente** (quem fará), **Ação** (o que será feito), **Meio/Modo** (como será feito), **Efeito/Finalidade** (para quê) e **Detalhamento** de um desses pontos.`
    },
    {
        disciplina: "Física",
        topico: "As 3 Leis de Newton",
        palavrasChave: ["fisica", "newton", "leis de newton", "inercia", "forca", "aceleracao", "acao e reacao", "dinamica"],
        resposta: `### ⚡ As 3 Leis de Newton

1. **1ª Lei — Princípio da Inércia:**
   * Todo corpo permanece em repouso ou em movimento retilíneo uniforme (MRU) a menos que uma força resultante atue sobre ele.
   * *Exemplo:* Quando um ônibus freia bruscamente, os passageiros tendem a ir para frente.

2. **2ª Lei — Princípio Fundamental da Dinâmica:**
   * A força resultante aplicada a um corpo é igual ao produto de sua massa pela aceleração adquirida:
   $$F_R = m \\cdot a$$
   * *Exemplo:* Empurrar um carrinho de compras vazio exige menos força do que empurrá-lo cheio para obter a mesma aceleração.

3. **3ª Lei — Princípio da Ação e Reação:**
   * Para toda força de ação aplicada sobre um corpo, surge uma força de reação de mesma intensidade, mesma direção e sentido oposto, atuando em **corpos diferentes**.
   * *Exemplo:* Ao caminhar, seus pés empurram o chão para trás e o chão empurra você para frente.`
    },
    {
        disciplina: "História",
        topico: "Revolução Industrial",
        palavrasChave: ["historia", "revolucao industrial", "maquina a vapor", "inglaterra", "industria", "proletariado", "burguesia"],
        resposta: `### 🏛️ Resumo: Revolução Industrial

Iniciada na **Inglaterra** em meados do século XVIII, transformou a produção artesanal em manufatura mecanizada:

* **Causas do pioneirismo inglês:** Acúmulo de capitais, reservas de carvão e ferro, mão de obra disponível (cercamentos dos campos) e estabilidade política.
* **Principais Fases:**
  1. **1ª Revolução (Séc. XVIII):** Máquina a vapor, tear mecânico, uso do carvão mineral e indústria têxtil.
  2. **2ª Revolução (Séc. XIX):** Eletricidade, petróleo, motor a combustão, aço e linhas de montagem (Fordismo/Taylorismo).
  3. **3ª Revolução (Séc. XX):** Informática, robótica, telecomunicações e biotecnologia.
* **Impactos Sociais:** Crescimento acelerado das cidades (urbanização), surgimento do proletariado operário, longas jornadas de trabalho e posterior organização dos sindicatos.`
    },
    {
        disciplina: "Química",
        topico: "Ligações Químicas e Tabela Periódica",
        palavrasChave: ["quimica", "ligacao", "ionica", "covalente", "metalica", "atomo", "molecula", "tabela periodica", "reacao"],
        resposta: `### 🧪 Resumo: Ligações Químicas

Os átomos realizam ligações químicas para atingir estabilidade eletrônica (Regra do Octeto):

1. **Ligação Iônica:** Ocorre entre **metal** (doa elétrons, vira cátion) e **ametal** (recebe elétrons, vira ânion). Exemplo: Cloreto de sódio ($NaCl$).
2. **Ligação Covalente:** Ocorre pelo **compartilhamento de pares de elétrons**, geralmente entre ametais ou com hidrogênio. Exemplo: Água ($H_2O$) e Gás Carbônico ($CO_2$).
3. **Ligação Metálica:** Ocorre entre átomos de metais, formando uma "nuvem" ou "mar de elétrons" livres que explica a alta condutividade elétrica e térmica dos metais.`
    },
    {
        disciplina: "Geografia",
        topico: "Globalização, Clima e Urbanização",
        palavrasChave: ["geografia", "globalizacao", "clima", "relevo", "urbanizacao", "biomas", "populacao", "geopolitica"],
        resposta: `### 🌍 Tópicos Essenciais de Geografia

* **Globalização:** Processo de integração econômica, cultural, social e informacional em escala mundial, impulsionado pelo avanço dos transportes e das telecomunicações.
* **Fatores Climáticos:** Latitude, altitude, maritimidade, continentalidade, massas de ar e correntes marítimas determinam o clima de cada região.
* **Urbanização Brasileira:** Ocorreu de forma rápida e concentrada a partir da segunda metade do século XX (êxodo rural), gerando desafios como macrocefalia urbana, déficit habitacional e ilhas de calor.`
    }
];

// Normaliza textos removendo acentos, pontuações e deixando em minúsculo
function normalizarTexto(texto) {
    return (texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s]/g, " ")
        .trim();
}

// Busca a resposta mais semelhante no BANCO_CONHECIMENTO
function buscarNoBancoLocal(perguntaUsuario, disciplinaSelecionada) {
    const stopwords = new Set([
        "como", "para", "que", "qual", "quais", "sobre", "uma", "uns", "umas",
        "das", "dos", "por", "com", "sem", "nao", "sim", "mais", "menos",
        "explique", "resumo", "faca", "crie", "exercicio", "conceito", "seguinte",
        "detalhadamente", "exemplos", "pratico", "gabarito", "passo", "tenho", "duvida"
    ]);

    const perguntaNormalizada = normalizarTexto(perguntaUsuario);
    const palavrasUsuario = perguntaNormalizada
        .split(/\s+/)
        .filter(p => p.length > 2 && !stopwords.has(p));

    const disciplinaSelNorm = normalizarTexto(disciplinaSelecionada);

    let melhorItem = null;
    let maiorPontuacao = 0;

    for (const item of BANCO_CONHECIMENTO) {
        let pontuacao = 0;
        const disciplinaItemNorm = normalizarTexto(item.disciplina);
        const topicoItemNorm = normalizarTexto(item.topico);
        const keywordsNorm = item.palavrasChave.map(k => normalizarTexto(k));

        // 1. Verifica se o usuário citou diretamente o nome da matéria na pergunta (ex: "biologia")
        if (perguntaNormalizada.includes(disciplinaItemNorm)) {
            pontuacao += 6;
        }

        // 2. Verifica correspondência com palavras-chave do item
        for (const kw of keywordsNorm) {
            if (perguntaNormalizada.includes(kw)) {
                pontuacao += 4;
            }
        }

        // 3. Verifica correspondência palavra por palavra com tópico e keywords
        for (const palavra of palavrasUsuario) {
            if (topicoItemNorm.includes(palavra)) {
                pontuacao += 3;
            }
            if (keywordsNorm.some(kw => kw.includes(palavra) || palavra.includes(kw))) {
                pontuacao += 2;
            }
        }

        // 4. Bônus se a disciplina selecionada no topo coincidir com a do item
        if (disciplinaSelNorm !== "geral" && disciplinaItemNorm === disciplinaSelNorm && pontuacao > 0) {
            pontuacao += 2;
        }

        if (pontuacao > maiorPontuacao) {
            maiorPontuacao = pontuacao;
            melhorItem = item;
        }
    }

    // Se encontrou algum tópico correspondente no banco.js, retorna a resposta
    if (melhorItem && maiorPontuacao > 0) {
        return melhorItem.resposta;
    }

    // Caso a matéria selecionada no seletor tenha algum conteúdo no banco, sugere o conteúdo dela
    if (disciplinaSelNorm !== "geral") {
        const itemDadisciplina = BANCO_CONHECIMENTO.find(
            i => normalizarTexto(i.disciplina) === disciplinaSelNorm
        );
        if (itemDadisciplina) {
            return itemDadisciplina.resposta;
        }
    }

    // Retorno amigável caso o tema específico ainda não exista no banco.js
    const disciplinasDisponiveis = [...new Set(BANCO_CONHECIMENTO.map(i => `**${i.disciplina}** (${i.topico})`))];
    return `Ainda não encontrei um disciplinal específico sobre esse termo exato na nossa base de estudos. Tente reformular sua pergunta mencionando uma das disciplinas disponíveis:\n\n* ${disciplinasDisponiveis.join("\n* ")}`;
}