const terminalInput = document.getElementById('terminal-input');
const terminalSaida = document.getElementById('terminal-saida');
const terminalBody = document.getElementById('terminal-body');

const comandos = {
    help: "Comandos disponíveis: <strong>sobre</strong>, <strong>skills</strong>, <strong>projetos</strong>, <strong>github</strong>, <strong>easter eggs</strong>, <strong>clear</strong> <br> <strong style='color: #f83838;'>ATENÇÃO: easter eggs disponíveis, tente encontrar!</strong>",
    sobre: "Alice Silva Pereira, 14 anos. Estudante Full-Stack focada no ecossistema JavaScript, Node.js e automações de testes com GitHub Actions.",
    skills: "HTML5, CSS3, JavaScript, Node.js, Git/GitHub, GitHub Actions e consumo de REST APIs.",
    projetos: "Alguns dos meus projetos mais recentes:<br>1. J.A.R.V.I.S. (IA & Voz)<br>2. Conversa com Terminal (CLI em Node.js)<br>3. Previsão do Tempo (API Groq)<br>4. Spotify Web (iTunes API)<br>Inclusive, todos estão sincronizados automaticamente na seção de Projetos!<br><strong style='color: #38bdf8;'>Dica: tente encontrar os easter eggs!</strong>",
    github: 'Meu perfil: <a href="https://github.com/AliceSilva2012" target="_blank" rel="noopener noreferrer" style="color: #38bdf8;">github.com/AliceSilva2012</a>',
    eastereggs: "Achou que era só isso? Tente procurar mais easter eggs, tem muitos escondidos!",
    "easter eggs": "Achou que era só isso? Tente procurar mais easter eggs, tem muitos escondidos!",
    "easter egg": "Parabéns, você desbloqueou um easter egg! <br> Tente procurar mais, tem muitos escondidos!",
    clear: "Terminal limpo! Digite <strong style='color: #38bdf8;'>help</strong> para ver os comandos disponíveis.",
    404: "Achou que ia conseguir me bugar não é? <br> Digite <strong style='color: #38bdf8;'>help</strong> para ver os comandos disponíveis.",
    ps2: "🔊 WOOOOOOOOOOWWW (não esquece do PS3!)",
    ps3: "🎮 'Não esquece do PS4!'",
    ps4: "🎮 'Não esquece do ps5!'",
    ps1: "🎮 'Não esquece do PS2!'",
    psvita: "🎮 'Não esquece do XBOX!'",
    jarvis: "🤖 'Ao seu dispor, Sr. Stark. Sistemas operando a 100%.'",
    ps5: "🎮 'Não esquece do psvita!'",
    zelda: "🗡️ 'It's dangerous to go alone! Take this: console.log(\"Hero!\");'",
    "tony stark": "🦾 'Eu sou o Homem de Ferro.'",
    nintendinho: "🎮 'Não esquece do nintendo switch!'",
    "nintendo switch": "🎮 'Não esquece do game boy!'",
    "game boy": "🎮 'Não esquece do nintendo ds!'",
    "nintendo ds": "🎮 'Não esquece do nintendo 3ds!'",
    "nintendo 3ds": "🎮 'Não esquece do xbox 360!'",
    "xbox 360": "🎮 'Não esquece do xbox one!'",
    "xbox one": "🎮 'Não esquece do minecraft!'",
    nintendo: "🎮 'ZEEEELLLLDAAAAAAAAAAAAAAA!'",
    xbox: "🎮 'Xbox? NOSTALGIC (não esquece do nintendinho)'",
    code: "Easter egg encontrado! Você é um verdadeiro dev, parabéns! <br> Tente procurar mais easter eggs, tem muitos escondidos!",
    minecraft: "⛏️ 'Cuidado com os Creepers! Não esquece do super mario world!'",
    "super mario world": "🍄 'Não esquece do super mario 64!'",
    "super mario 64": "🍄 'Não esquece do sonic!'",
    sonic: "🦔 'Não esquece do tetris!'",
    tetris: "🧩 'Não esquece do pacman!'",
    pacman: "👾 'Não esquece do donkey kong!'",
    "donkey kong": "🦍 'Não esquece do pokemon!'",
    "capitao america": "Eu posso fazer isso o dia todo.",
    thor: "Traga-me o Thanos!",
    vingadores: "Já ouviu falar do Tony Stark? Ele é um cara legal, mas não se esqueça dos outros Vingadores! <br> Tente procurar mais easter eggs, tem muitos escondidos!",
    hulk: "Esse é o meu segredo, Capitão, tô sempre com raiva.",
    "homem aranha": "🕷️ 'Com grandes poderes vêm grandes responsabilidades.'",
    "viuva negra": "Eu não tinha nada, e aí eu consegui esse emprego, essa família. Mas nada dura para sempre.",
    "gaviao arqueiro": "A cidade está voando, estamos lutando contra um exército de robôs e eu tenho um arco e flecha. Nada disso faz sentido.",
    pokemon: "🔴 'Um Pikachu selvagem apareceu! Ele usou Choque do Trovão no seu servidor! <br> <span style='color: #efecec;'>Caramba, que tanto jogo, já viu algum filme dos Vingadores?</span>'",
    roblox: "AAÀAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA, não me pagam pra isso!",
    jesus: "✝️ 'Eu sou o caminho, a verdade e a vida'. <br> Boa, tem muito mais easter eggs escondidos, tente procurar mais!",
    darthvader: "'Luke, eu sou seu pai.', <br> AAAAAAAAAAAAAAAA, plot twist!",
    ola: "Olá, que formal! Está procurando easter eggs? Tenta de novo<br>Digite <strong style='color: #38bdf8;'>help</strong> para ver os comandos disponíveis. <br> Digite <strong style='color: #38bdf8;'>clear</strong> para o terminal voltar ao normal (se quiser).",
    alice: "EEEEEEEEUUUUU?!",
    matrix: "<span style='color: #00ff00;'>01000001 01001100 01001001 01000011 01000101 (Você encontrou a Matrix!)</span>",
    oi: "Olá ser humano! Digite <strong style='color: #38bdf8;'>help</strong> para ver os comandos disponíveis."
};

if (terminalInput) {
    terminalInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            const comandoDigitado = this.value.trim().toLowerCase();
            this.value = '';
            if (comandoDigitado === '') return;
            if (comandoDigitado === 'limpar' || comandoDigitado === 'clear') {
                terminalSaida.innerHTML = '';
                return;
            }
            processarComando(comandoDigitado);
        }
    });
}

function processarComando(comando) {
    const linhaComando = document.createElement('div');
    linhaComando.style.marginTop = '8px';
    linhaComando.innerHTML = `<span class="prompt">alice@dev:~$</span> ${comando}`;
    terminalSaida.appendChild(linhaComando);

    if (comando === 'matrix') {
        terminalBody.style.backgroundColor = '#020617';
        terminalBody.style.borderColor = '#00ff00';
        terminalBody.style.boxShadow = '0 0 15px rgba(0, 255, 0, 0.4)';
    }

    const linhaResposta = document.createElement('div');
    linhaResposta.style.color = '#cbd5e1';
    linhaResposta.style.marginBottom = '8px';

    if (comandos[comando]) {
        linhaResposta.innerHTML = comandos[comando];
    } else {
        linhaResposta.innerHTML = `Comando não reconhecido: <span style="color: #ef4444;">${comando}</span>. Digite <strong style="color: #38bdf8;">'help'</strong> para ver a lista.`;
    }

    terminalSaida.appendChild(linhaResposta);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

const frases = [
    "Estudante de Desenvolvimento Full-Stack",
    "Rotas, IA & APIs",
    "Automações & GitHub Actions",
    "Desenvolvendo projetos"
];

const elementoTexto = document.getElementById('typewriter-texto');
const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (elementoTexto) {
    if (prefereMenosMovimento) {
        elementoTexto.textContent = frases[0];
    } else {
        let fraseIndex = 0;
        let letraIndex = 0;
        let apagando = false;

        function animarTexto() {
            const fraseAtual = frases[fraseIndex];
            if (!apagando) {
                elementoTexto.textContent = fraseAtual.substring(0, letraIndex + 1);
                letraIndex++;
                if (letraIndex === fraseAtual.length) {
                    apagando = true;
                    setTimeout(animarTexto, 2000);
                    return;
                }
            } else {
                elementoTexto.textContent = fraseAtual.substring(0, letraIndex - 1);
                letraIndex--;
                if (letraIndex === 0) {
                    apagando = false;
                    fraseIndex = (fraseIndex + 1) % frases.length;
                }
            }
            setTimeout(animarTexto, apagando ? 50 : 100);
        }

        animarTexto();
    }
}

let todosOsProjetos = [];
let categoriaAtiva = 'todos';
let termoBusca = '';
let ordenacaoAtiva = 'recentes';

const containerProjetos = document.getElementById('lista-projetos');
const campoBusca = document.getElementById('campo-busca-projetos');
const seletorOrdenacao = document.getElementById('seletor-ordenacao');
const mensagemVazia = document.getElementById('mensagem-vazia');
const botoesFiltro = document.querySelectorAll('#filtros-projetos .btn-filtro');

function obterClasseTag(categoria) {
    const mapa = {
        fullstack: 'tag-fullstack',
        backend: 'tag-backend',
        frontend: 'tag-frontend'
    };
    return mapa[categoria] || 'tag-frontend';
}

function normalizarTexto(texto) {
    return String(texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function ordenarLista(lista) {
    const copia = [...lista];
    if (ordenacaoAtiva === 'estrelas') {
        return copia.sort((a, b) => (b.estrelas || 0) - (a.estrelas || 0));
    }
    if (ordenacaoAtiva === 'alfabetica') {
        return copia.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
    }
    return copia.sort((a, b) => new Date(b.ultimoCommitEm || 0) - new Date(a.ultimoCommitEm || 0));
}

function renderizarProjetos() {
    if (!containerProjetos) return;

    const termoNormalizado = normalizarTexto(termoBusca.trim());

    const filtrados = todosOsProjetos.filter(projeto => {
        const categoriaProjeto = normalizarTexto(projeto.categoria);
        const bateCategoria = categoriaAtiva === 'todos' || categoriaProjeto === categoriaAtiva;
        if (!bateCategoria) return false;
        if (!termoNormalizado) return true;

        const alvoBusca = normalizarTexto([
            projeto.titulo,
            projeto.repositorio,
            projeto.etiqueta,
            projeto.resumoCurto,
            ...(projeto.tecnologias || [])
        ].join(' '));

        const termoEscapado = termoNormalizado.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regexPalavra = new RegExp(`(?:^|[^a-z0-9])${termoEscapado}`, 'i');
        return regexPalavra.test(alvoBusca);
    });

    const ordenados = ordenarLista(filtrados);
    containerProjetos.innerHTML = '';

    if (ordenados.length === 0) {
        if (mensagemVazia) mensagemVazia.hidden = false;
        return;
    }

    if (mensagemVazia) mensagemVazia.hidden = true;

    ordenados.forEach(projeto => {
        const card = document.createElement('article');
        card.className = 'projetos-card';
        card.setAttribute('data-category', projeto.categoria);

        const selosTech = (projeto.tecnologias || [])
            .map(tech => `<span class="selo-tecnologia">${tech}</span>`)
            .join('');

        const linkDemoHtml = projeto.urlDemo
            ? `<a href="${projeto.urlDemo}" target="_blank" rel="noopener noreferrer">Teste no Navegador</a> | `
            : '';

        card.innerHTML = `
            <img
                src="${projeto.imagem}"
                alt="Preview do projeto ${projeto.titulo}"
                class="projetos-imagem"
                loading="lazy"
                onerror="this.onerror=null;this.src='${projeto.imagemAlternativa || ''}';"
            >
            <div class="caixa-textos-projeto">
                <span class="tag-categoria ${obterClasseTag(projeto.categoria)}">${projeto.etiqueta}</span>
                <h3 class="info-projetos">${projeto.titulo}</h3>
                <p class="info-projetos-descricao">${projeto.resumoCurto}</p>
                <div class="lista-tecnologias">${selosTech}</div>
                <div class="rodape-card-projeto">
                    <p class="link-projetos">
                        ${linkDemoHtml}<a href="${projeto.urlGithub}" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </p>
                    <button type="button" class="botao-detalhes" data-id="${projeto.id}">Ver Detalhes</button>
                </div>
            </div>
        `;

        card.addEventListener('click', evento => {
            if (evento.target.closest('a')) return;
            if (typeof window.abrirModalProjeto === 'function') {
                window.abrirModalProjeto(projeto);
            }
        });

        containerProjetos.appendChild(card);
    });
}

async function carregarProjetos() {
    if (!containerProjetos) return;
    try {
        const resposta = await fetch('./data/projetos.json');
        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status}`);
        }
        const dados = await resposta.json();
        todosOsProjetos = Array.isArray(dados) ? dados : [];
        renderizarProjetos();
    } catch (erro) {
        console.error('Erro ao carregar data/projetos.json:', erro);
        if (mensagemVazia) {
            mensagemVazia.textContent = 'Não foi possível carregar os projetos no momento.';
            mensagemVazia.hidden = false;
        }
    }
}

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');
        categoriaAtiva = normalizarTexto(botao.getAttribute('data-categoria') || 'todos');
        renderizarProjetos();
    });
});

if (campoBusca) {
    campoBusca.addEventListener('input', evento => {
        termoBusca = evento.target.value;
        renderizarProjetos();
    });
}

if (seletorOrdenacao) {
    seletorOrdenacao.addEventListener('change', evento => {
        ordenacaoAtiva = evento.target.value;
        renderizarProjetos();
    });
}

carregarProjetos();

const modalProjeto = document.getElementById('modal-projeto');
const botaoFecharModal = document.getElementById('modal-fechar');

window.abrirModalProjeto = function (projeto) {
    if (!modalProjeto) return;

    const modalImagem = document.getElementById('modal-imagem');
    const modalEtiqueta = document.getElementById('modal-etiqueta');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalResumo = document.getElementById('modal-resumo');
    const modalProblema = document.getElementById('modal-problema');
    const modalPontos = document.getElementById('modal-pontos');
    const modalPublico = document.getElementById('modal-publico');
    const modalTecnologias = document.getElementById('modal-tecnologias');
    const modalLinkDemo = document.getElementById('modal-link-demo');
    const modalLinkGithub = document.getElementById('modal-link-github');

    modalImagem.src = projeto.imagem;
    modalImagem.alt = `Preview do projeto ${projeto.titulo}`;
    modalImagem.onerror = function () {
        this.onerror = null;
        this.src = projeto.imagemAlternativa || '';
    };

    modalEtiqueta.className = `tag-categoria ${obterClasseTag(projeto.categoria)}`;
    modalEtiqueta.textContent = projeto.etiqueta;
    modalTitulo.textContent = projeto.titulo;
    modalResumo.textContent = projeto.resumoCurto;
    modalProblema.textContent = projeto.problema;
    modalPublico.textContent = projeto.paraQuemE;

    modalPontos.innerHTML = (projeto.pontosChave || [])
        .map(ponto => `<li>${ponto}</li>`)
        .join('');

    modalTecnologias.innerHTML = (projeto.tecnologias || [])
        .map(tech => `<span class="selo-tecnologia">${tech}</span>`)
        .join('');

    if (projeto.urlDemo) {
        modalLinkDemo.href = projeto.urlDemo;
        modalLinkDemo.style.display = 'inline-flex';
    } else {
        modalLinkDemo.style.display = 'none';
    }

    modalLinkGithub.href = projeto.urlGithub;
    modalProjeto.hidden = false;
    document.body.style.overflow = 'hidden';
};

function fecharModalProjeto() {
    if (!modalProjeto) return;
    modalProjeto.hidden = true;
    document.body.style.overflow = '';
}

if (botaoFecharModal) {
    botaoFecharModal.addEventListener('click', fecharModalProjeto);
}

if (modalProjeto) {
    modalProjeto.addEventListener('click', evento => {
        if (evento.target === modalProjeto) {
            fecharModalProjeto();
        }
    });
}

document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && modalProjeto && !modalProjeto.hidden) {
        fecharModalProjeto();
    }
});

function iniciarAnimacaoScroll() { //ANIMACIOOOOOOOOOOOOOOOONEEEEE
    const observador = new IntersectionObserver((entradas, obs) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                obs.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.22,
        rootMargin: '0px 0px -60px 0px'
    });

    const observarElementos = () => {
        const alvos = document.querySelectorAll(
            'section h2, .sobre-caixa, .projetos-card, .tecnologias-card, .habilidades-card, .terminal-container, .contatos-card, .estatisticas-container'
        );
        alvos.forEach((el, indice) => {
            if (!el.classList.contains('revelar')) {
                el.classList.add('revelar');
                if (
                    el.classList.contains('projetos-card') ||
                    el.classList.contains('tecnologias-card') ||
                    el.classList.contains('habilidades-card')
                ) {
                    el.style.transitionDelay = `${(indice % 4) * 130}ms`;
                }
                observador.observe(el);
            }
        });
    };

    observarElementos();

    const listaProjetos = document.getElementById('lista-projetos');
    if (listaProjetos) {
        const mutacao = new MutationObserver(observarElementos);
        mutacao.observe(listaProjetos, { childList: true });
    }
}

iniciarAnimacaoScroll();

function iniciarScrollSpySidebar() {
    const linksSidebar = document.querySelectorAll('.sidebar .menu-link');
    const secoes = document.querySelectorAll('main[id], section[id]');

    if (!linksSidebar.length || !secoes.length) return;

    // Atualiza o ativo imediatamente ao clicar no link
    linksSidebar.forEach(link => {
        link.addEventListener('click', () => {
            linksSidebar.forEach(l => l.classList.remove('ativo'));
            link.classList.add('ativo');
        });
    });

    // Atualiza o ativo automaticamente conforme o usuário rola a página
    const observadorMenu = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                const idAtual = entrada.target.getAttribute('id');
                linksSidebar.forEach(link => {
                    link.classList.toggle('ativo', link.getAttribute('href') === `#${idAtual}`);
                });
            }
        });
    }, {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
    });

    secoes.forEach(secao => observadorMenu.observe(secao));
}

iniciarScrollSpySidebar();
