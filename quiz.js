let nivel = "basico";
let pontuacao = 0;
let perguntaAtual = 0;
let perguntas = [];
let perguntaSelecionada;

const nivelSpan = document.getElementById("nivelAtual");
const pontuacaoSpan = document.getElementById("pontuacao");
const contadorSpan = document.getElementById("contadorPergunta");
const perguntaTexto = document.getElementById("perguntaTexto");
const opcoesContainer = document.getElementById("opcoes");
const btnProximo = document.getElementById("btnProximo");

// Banco de perguntas será carregado depois
const bancoPerguntas = {
    basico: [],
    intermediario: [],
    avancado: []
};

bancoPerguntas.basico = [

{
pergunta: "No modelo cliente-servidor, qual é o papel principal do navegador?",
opcoes: [
{ texto: "Interpretar e renderizar conteúdo recebido do servidor", correta: true },
{ texto: "Executar consultas SQL diretamente no banco de dados", correta: false },
{ texto: "Compilar o código PHP antes da transmissão", correta: false },
{ texto: "Gerenciar portas de rede e roteamento", correta: false }
]
},

{
pergunta: "HTML pode ser definido como:",
opcoes: [
{ texto: "Uma linguagem de marcação estrutural para organização de conteúdo", correta: true },
{ texto: "Uma linguagem de programação orientada a eventos", correta: false },
{ texto: "Um protocolo de transferência de hipertexto", correta: false },
{ texto: "Uma linguagem de estilo para formatação visual", correta: false }
]
},

{
pergunta: "Qual é a finalidade principal do CSS em páginas web?",
opcoes: [
{ texto: "Aplicar regras de apresentação e estilização visual", correta: true },
{ texto: "Executar funções lógicas e condicionais", correta: false },
{ texto: "Controlar requisições ao banco de dados", correta: false },
{ texto: "Interpretar tags estruturais do HTML", correta: false }
]
},

{
pergunta: "JavaScript é executado, por padrão:",
opcoes: [
{ texto: "No ambiente do navegador, no lado do cliente", correta: true },
{ texto: "Somente em servidores Apache", correta: false },
{ texto: "Apenas através de compilação nativa", correta: false },
{ texto: "Exclusivamente dentro de bancos de dados SQL", correta: false }
]
},

{
pergunta: "PHP é caracterizado como:",
opcoes: [
{ texto: "Uma linguagem de script executada no servidor", correta: true },
{ texto: "Uma folha de estilos em cascata", correta: false },
{ texto: "Uma linguagem de marcação hierárquica", correta: false },
{ texto: "Um framework para aplicações híbridas", correta: false }
]
},

{
pergunta: "A integração do PHP com banco de dados permite:",
opcoes: [
{ texto: "Manipular dados armazenados de forma persistente", correta: true },
{ texto: "Renderizar gráficos vetoriais no navegador", correta: false },
{ texto: "Executar animações CSS automaticamente", correta: false },
{ texto: "Substituir o uso de HTML na camada de apresentação", correta: false }
]
},

{
pergunta: "O atributo 'href' é utilizado em qual elemento HTML?",
opcoes: [
{ texto: "<a>", correta: true },
{ texto: "<link>", correta: false },
{ texto: "<script>", correta: false },
{ texto: "<nav>", correta: false }
]
},

{
pergunta: "O seletor '.container' em CSS indica:",
opcoes: [
{ texto: "Um elemento com classe chamada container", correta: true },
{ texto: "Um elemento com ID container", correta: false },
{ texto: "Uma tag HTML denominada container", correta: false },
{ texto: "Uma pseudo-classe aplicada automaticamente", correta: false }
]
},

{
pergunta: "Em JavaScript, 'let' define:",
opcoes: [
{ texto: "Uma variável com escopo de bloco", correta: true },
{ texto: "Uma constante imutável", correta: false },
{ texto: "Um objeto JSON por padrão", correta: false },
{ texto: "Uma função armazenada na heap", correta: false }
]
},

{
pergunta: "MySQL e PostgreSQL são exemplos de:",
opcoes: [
{ texto: "Sistemas gerenciadores de banco de dados relacionais", correta: true },
{ texto: "Servidores de cache de navegador", correta: false },
{ texto: "Motores de renderização CSS", correta: false },
{ texto: "Bibliotecas nativas do JavaScript", correta: false }
]
}

];

bancoPerguntas.intermediario = [

{
pergunta: "No modelo cliente-servidor, qual afirmação descreve corretamente o papel do servidor web?",
opcoes: [
{ texto: "Processar requisições HTTP e retornar respostas baseadas em recursos solicitados", correta: true },
{ texto: "Interpretar folhas de estilo CSS diretamente no navegador", correta: false },
{ texto: "Executar scripts JavaScript no ambiente do cliente", correta: false },
{ texto: "Armazenar apenas arquivos estáticos sem processamento", correta: false }
]
},

{
pergunta: "Em HTML, qual elemento é semanticamente apropriado para estruturar a navegação principal de um site?",
opcoes: [
{ texto: "<nav>", correta: true },
{ texto: "<section>", correta: false },
{ texto: "<header>", correta: false },
{ texto: "<menu>", correta: false }
]
},

{
pergunta: "Sobre CSS, qual afirmação é correta?",
opcoes: [
{ texto: "A cascata define prioridade entre regras considerando especificidade e ordem de declaração", correta: true },
{ texto: "IDs possuem menor peso que classes", correta: false },
{ texto: "Estilos inline têm menor prioridade que estilos externos", correta: false },
{ texto: "A herança ignora propriedades tipográficas", correta: false }
]
},

{
pergunta: "No JavaScript, eventos são caracterizados como:",
opcoes: [
{ texto: "Mecanismos que disparam funções em resposta a interações do usuário ou do sistema", correta: true },
{ texto: "Estruturas obrigatórias para criação de objetos", correta: false },
{ texto: "Modos de declarar variáveis em escopo global", correta: false },
{ texto: "Métodos internos exclusivos do DOM", correta: false }
]
},

{
pergunta: "Em PHP, qual é o comportamento padrão ao interpolar variáveis dentro de strings com aspas duplas?",
opcoes: [
{ texto: "A variável é interpretada e substituída pelo seu valor", correta: true },
{ texto: "A variável é tratada como literal e não é expandida", correta: false },
{ texto: "O PHP converte automaticamente em inteiro", correta: false },
{ texto: "A variável é destruída após a interpolação", correta: false }
]
},

{
pergunta: "Ao integrar PHP e banco de dados, qual prática é essencial para segurança?",
opcoes: [
{ texto: "Uso de prepared statements para prevenir SQL Injection", correta: true },
{ texto: "Concatenar diretamente valores de formulários na query", correta: false },
{ texto: "Executar consultas sem validação de entrada", correta: false },
{ texto: "Permitir conexão aberta sem autenticação", correta: false }
]
},

{
pergunta: "Em HTML5, qual atributo é adequado para melhorar acessibilidade em imagens?",
opcoes: [
{ texto: "alt", correta: true },
{ texto: "srcset", correta: false },
{ texto: "media", correta: false },
{ texto: "viewport", correta: false }
]
},

{
pergunta: "Em CSS, o seletor '#menu li a:hover' indica:",
opcoes: [
{ texto: "Um link dentro de um item de lista dentro de um elemento com ID menu, quando em estado hover", correta: true },
{ texto: "Uma classe aplicada automaticamente a todos os links", correta: false },
{ texto: "Um pseudo-elemento com prioridade superior a IDs", correta: false },
{ texto: "Um seletor inválido por combinar múltiplos níveis", correta: false }
]
},

{
pergunta: "No JavaScript, 'document.querySelector()' retorna:",
opcoes: [
{ texto: "O primeiro elemento correspondente ao seletor informado", correta: true },
{ texto: "Uma lista de todos os elementos correspondentes", correta: false },
{ texto: "Apenas elementos com ID", correta: false },
{ texto: "Um array mutável de nós DOM", correta: false }
]
},

{
pergunta: "Na conexão PHP–MySQL utilizando PDO, qual afirmação é correta?",
opcoes: [
{ texto: "PDO permite abstração de diferentes SGBDs usando a mesma interface", correta: true },
{ texto: "PDO funciona apenas com MySQL", correta: false },
{ texto: "PDO não suporta transações", correta: false },
{ texto: "PDO não pode ser usado com prepared statements", correta: false }
]
}

];

bancoPerguntas.avancado = [

{
pergunta: "Em uma arquitetura web, qual situação caracteriza processamento assíncrono no lado do cliente?",
opcoes: [
{ texto: "Requisições AJAX que atualizam elementos sem recarregar a página", correta: true },
{ texto: "Execução sequencial bloqueante de scripts PHP", correta: false },
{ texto: "Renderização completa via servidor a cada requisição", correta: false },
{ texto: "Consulta SQL direta executada pelo navegador", correta: false }
]
},

{
pergunta: "Ao estruturar um documento HTML semântico, qual escolha melhora indexação e acessibilidade?",
opcoes: [
{ texto: "Uso adequado de elementos estruturais como <main>, <article> e <aside>", correta: true },
{ texto: "Substituir tags semânticas por <div> para padronização", correta: false },
{ texto: "Criar estruturas de navegação exclusivamente via tabelas", correta: false },
{ texto: "Evitar cabeçalhos hierárquicos h1–h6", correta: false }
]
},

{
pergunta: "Qual técnica CSS permite adaptação fluida de layouts em resoluções distintas?",
opcoes: [
{ texto: "Media queries aplicadas a breakpoints responsivos", correta: true },
{ texto: "Uso fixo de pixels em todos os elementos", correta: false },
{ texto: "Definição de layout baseado exclusivamente em floats", correta: false },
{ texto: "Remoção de unidade relativa em containers", correta: false }
]
},

{
pergunta: "Em JavaScript, closures permitem:",
opcoes: [
{ texto: "Manter acesso a variáveis de escopo externo mesmo após a função pai ter sido executada", correta: true },
{ texto: "Declaração automática de classes privadas", correta: false },
{ texto: "Forçar execução síncrona de todas as funções", correta: false },
{ texto: "Substituir o uso de objetos e protótipos", correta: false }
]
},

{
pergunta: "Em PHP orientado a objetos, qual afirmação está correta?",
opcoes: [
{ texto: "Métodos podem ser sobrescritos em classes derivadas utilizando herança", correta: true },
{ texto: "Interfaces podem conter implementação de métodos", correta: false },
{ texto: "A visibilidade 'private' permite acesso externo", correta: false },
{ texto: "Classes não podem declarar atributos", correta: false }
]
},

{
pergunta: "No contexto de integração PHP com banco de dados, qual abordagem garante consistência de múltiplas operações dependentes?",
opcoes: [
{ texto: "Uso de transações com COMMIT e ROLLBACK", correta: true },
{ texto: "Execução paralela de queries sem controle", correta: false },
{ texto: "Concatenação de SQL em string única", correta: false },
{ texto: "Remoção de chaves primárias e estrangeiras", correta: false }
]
},

{
pergunta: "Em aplicações web, CORS está relacionado a:",
opcoes: [
{ texto: "Políticas de segurança para compartilhamento de recursos entre domínios", correta: true },
{ texto: "Compressão automática de arquivos CSS", correta: false },
{ texto: "Compilação antecipada de scripts PHP", correta: false },
{ texto: "Criação de tabelas normalizadas em SQL", correta: false }
]
},

{
pergunta: "No JavaScript moderno, 'async/await' permite:",
opcoes: [
{ texto: "Escrever código assíncrono com sintaxe semelhante ao síncrono", correta: true },
{ texto: "Bloquear execução do navegador até a resposta", correta: false },
{ texto: "Substituir completamente o uso de Promises", correta: false },
{ texto: "Executar scripts no servidor sem Node.js", correta: false }
]
},

{
pergunta: "Em PHP, a sanitização e validação de entradas é fundamental para evitar:",
opcoes: [
{ texto: "SQL Injection e execução indevida de comandos", correta: true },
{ texto: "Erros de renderização CSS", correta: false },
{ texto: "Perda da estrutura semântica do HTML", correta: false },
{ texto: "Carregamento assíncrono no navegador", correta: false }
]
},

{
pergunta: "A integração avançada entre PHP e banco relaciona-se à:",
opcoes: [
{ texto: "Modelagem relacional adequada, normalização e consultas otimizadas", correta: true },
{ texto: "Execução de CSS diretamente no servidor", correta: false },
{ texto: "Renderização gráfica baseada em canvas", correta: false },
{ texto: "Substituição da camada de apresentação HTML", correta: false }
]
}

];


// carregar perguntas da etapa seguinte
function carregarPerguntas() {
    perguntas = bancoPerguntas[nivel];
}

// exibir pergunta
function mostrarPergunta() {
    perguntaSelecionada = perguntas[perguntaAtual];
    perguntaTexto.textContent = perguntaSelecionada.pergunta;

    opcoesContainer.innerHTML = "";

    perguntaSelecionada.opcoes.forEach(opcao => {
        const btn = document.createElement("div");
        btn.classList.add("opcao");
        btn.textContent = opcao.texto;
        btn.onclick = () => selecionarResposta(opcao.correta, btn);
        opcoesContainer.appendChild(btn);
    });

    contadorSpan.textContent = perguntaAtual + 1;
}

// quando o usuário responde:
function selecionarResposta(correta, elemento) {
    const botoes = document.querySelectorAll(".opcao");
    botoes.forEach(btn => btn.onclick = null);

    if (correta) {
        pontuacao += 10;
        elemento.classList.add("correta");
    } else {
        elemento.classList.add("errada");
    }

    pontuacaoSpan.textContent = pontuacao;
    btnProximo.classList.remove("oculto");
}

// avançar
btnProximo.onclick = () => {
    perguntaAtual++;

    if (perguntaAtual >= 10) {
        if (nivel === "basico") nivel = "intermediario";
        else if (nivel === "intermediario") nivel = "avancado";
        else return finalizarQuiz();

        perguntaAtual = 0;
        nivelSpan.textContent = nivel.charAt(0).toUpperCase() + nivel.slice(1);
        carregarPerguntas();
    }

    btnProximo.classList.add("oculto");
    mostrarPergunta();
};

// finalizar
function finalizarQuiz() {
    alert("Quiz concluído! Pontuação final: " + pontuacao);
    window.location.href = "index.html";
}

// iniciar
carregarPerguntas();
mostrarPergunta();
