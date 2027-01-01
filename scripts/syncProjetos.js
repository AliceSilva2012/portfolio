import fs from 'node:fs/promises';
import path from 'node:path';

const USUARIO_GITHUB = 'AliceSilva2012';
const CAMINHO_SAIDA = path.resolve('data/projetos.json');
const TOKEN_GITHUB = process.env.GITHUB_TOKEN || '';

const CAPAS_LOCAIS = {
  previsao_tempo: './img/projeto5.png',
  spotify: './img/projeto8.png',
  pixelhub: './img/projeto1.png',
  projetoSTEAM: './img/projeto2.png',
  'agente-ia': './img/projeto10.png',
  'teste_node-js': './img/projeto7.png',
  pokedex: './img/projeto3.png',
  deliveryhub: './img/projeto4.png',
  selibi: './img/projeto6.png',
  ominitrix: './img/projeto9.png',
  'trainer-wiki': './img/projeto11.png',
    nexsteam: './img/projeto12.png',
  'analisador-texto': './img/projeto13.png',
  'uptime-checker': './img/projeto14.png'
};

const PERFIS_PROJETOS = {
  'agente-ia': {
    titulo: 'J.A.R.V.I.S. – Assistente Virtual IA',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & IA',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'Groq API', 'Web Speech API'],
    problema: 'Facilita a interação por voz com modelos de linguagem em tempo real diretamente no navegador.',
    pontosChave: [
      'Interface visual interativa inspirada no Reator Arc',
      'Reconhecimento e síntese de voz com Web Speech API',
      'Back-end Node.js/Express integrado a APIs de IA'
    ],
    paraQuemE: 'Desenvolvedores e entusiastas que querem testar assistentes de voz com IA.'
  },
  'teste_node-js': {
    titulo: 'Conversa com Terminal',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & Node.js',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js'],
    problema: 'Simula um ambiente de terminal interativo na web com lógica orientada a objetos no servidor.',
    pontosChave: [
      'Arquitetura cliente-servidor com Express.js',
      'Comandos dinâmicos e respostas em tempo real',
      'Interface estilizada de linha de comando no navegador'
    ],
    paraQuemE: 'Estudantes de programação praticando Node.js, rotas e manipulação do DOM.'
  },
  previsao_tempo: {
    titulo: 'Previsão do Tempo Inteligente',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & IA',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'OpenWeatherMap API', 'Groq API'],
    problema: 'Ajuda a decidir o que vestir combinando dados climáticos reais com sugestões inteligentes, mantendo as chaves de API protegidas no servidor.',
    pontosChave: [
      'Back-end em Node.js/Express para proteger chaves de API com .env',
      'Consulta de clima, temperatura e umidade em tempo real',
      'Sugestões personalizadas de vestuário com IA (Groq)',
      'Interface responsiva com atualização instantânea'
    ],
    paraQuemE: 'Qualquer pessoa que deseja consultar o clima de forma prática antes de sair.'
  },

  spotify: {
    titulo: 'Spotify Web Clone',
    categoria: 'frontend',
    etiqueta: 'Front-End & API',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'iTunes API'],
    problema: 'Permite pesquisar artistas e ouvir prévias de músicas sem precisar instalar aplicativos.',
    pontosChave: [
      'Busca em tempo real integrada à API pública do iTunes',
      'Player funcional com reprodução de prévias de 30 segundos',
      'Layout escuro inspirado na interface oficial do Spotify'
    ],
    paraQuemE: 'Amantes de música e recrutadores avaliando consumo de REST APIs no front-end.'
  },
  pixelhub: {
    titulo: 'PixelHub',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & API',
    demo: 'https://pixelhub-rosy.vercel.app',
    tecnologias: ['Node.js', 'Express', 'HTML5', 'CSS3', 'JavaScript', 'RAWG API', 'localStorage', 'Vercel'],
    problema: 'Centraliza descoberta de jogos, trailers e controle de progresso pessoal em um catálogo em estilo cartucho.',
    pontosChave: [
      'Back-end em Node.js e Express com RAWG API, capas dinâmicas com cache e skeleton loading',
      'Busca em tempo real, filtros por status salvos no localStorage e ordenação dinâmica',
      'Modais com trailer do YouTube e botão "Me Surpreenda" para sortear jogos do catálogo'
    ],
    paraQuemE: 'Jogadores buscando organizar o que querem jogar e visitantes explorando interfaces temáticas full-stack.'
  },
  projetoSTEAM: {
    titulo: 'SenseFire – Monitoramento Ambiental',
    categoria: 'frontend',
    etiqueta: 'Front-End & S.T.E.A.M.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'IoT / Sensores'],
    problema: 'Apresenta uma solução tecnológica para prevenção e alerta precoce de incêndios florestais.',
    pontosChave: [
      'Site institucional detalhando o funcionamento dos sensores',
      'Demonstração visual do fluxo de monitoramento e alertas',
      'Projeto multidisciplinar focado em impacto ambiental'
    ],
    paraQuemE: 'Avaliadores de projetos S.T.E.A.M. e interessados em tecnologia sustentável.'
  },
  pokedex: {
    titulo: 'Pokédex Web',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & API',
    tecnologias: ['Node.js', 'Express', 'HTML5', 'CSS3', 'JavaScript', 'PokéAPI', 'localStorage', 'Vercel'],
    problema: 'Facilita a consulta rápida de status, tipos, gritos e montagem de time Pokémon em uma interface clássica e responsiva.',
    pontosChave: [
      'Servidor proxy em Node.js e Express com cache em memória (Map) para a PokéAPI',
      'Modal de detalhes com barras de status base, habilidades, tipos e arte oficial',
      'Gritos originais (latest e legacy 8 bits alternáveis pela tecla L) e sistema Meu Time salvo no localStorage'
    ],
    paraQuemE: 'Fãs da franquia Pokémon e desenvolvedores estudando arquitetura full-stack e integração com APIs.'
  },
  deliveryhub: {
    titulo: 'DeliveryHub',
    categoria: 'frontend',
    etiqueta: 'Front-End & E-commerce',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    problema: 'Organiza cardápios e pedidos online em uma experiência simples e rápida para o cliente.',
    pontosChave: [
      'Vitrine de produtos organizada por categorias',
      'Fluxo visual intuitivo para escolha de itens',
      'Layout moderno focado em conversão e usabilidade'
    ],
    paraQuemE: 'Pequenos negócios e usuários que buscam interfaces de pedidos online.'
  },
  selibi: {
    titulo: 'Blog Literário Selibi',
    categoria: 'frontend',
    etiqueta: 'Front-End & Conteúdo',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    problema: 'Oferece um espaço dedicado à leitura e compartilhamento de recomendações de livros em uma só interface.',
    pontosChave: [
      'Tipografia e espaçamento pensados para leitura confortável',
      'Organização clara de artigos e destaques literários',
      'Interface leve construída com HTML5 e CSS3 semântico'
    ],
    paraQuemE: 'Leitores e criadores de conteúdo literário na web.'
  },
  ominitrix: {
    titulo: 'Omnitrix Web Interativo',
    categoria: 'frontend',
    etiqueta: 'Front-End & Animações',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    problema: 'Recria de forma interativa no navegador a seleção de alienígenas do clássico Omnitrix do Ben10.',
    pontosChave: [
      'Animações e transições visuais controladas via JavaScript',
      'Efeitos sonoros e visuais sincronizados com a interação',
      'Estilização avançada com CSS3'
    ],
    paraQuemE: 'Fãs da animação e entusiastas de interatividade criativa no navegador.'
  },
  'trainer-wiki': {
    titulo: 'Trainer Wiki',
    categoria: 'frontend',
    etiqueta: 'Front-End & Catálogo',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    problema: 'Reúne informações e perfis de treinadores em uma enciclopédia local de fácil acesso.',
    pontosChave: [
      'Interface temática inspirada em dispositivos portáteis',
      'Exibição estruturada de perfis e equipes',
      'Navegação rápida sem recarregamento de página'
    ],
    paraQuemE: 'Fãs do universo Pokémon e visitantes explorando layouts criativos.'
  },
    nexsteam: {
    titulo: 'NexSteam – Catálogo de Filmes, Séries e Animes',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & APIs',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'Wikipedia API', 'TVMaze API'],
    problema: 'Centraliza filmes, séries e animes em uma vitrine única com busca rápida, trailers e lista de favoritos persistente, reunindo diversos tipos de conteúdo em uma só interface.',
    pontosChave: [
      'Consultas paralelas com Promise.all nas APIs da Wikipedia e TVMaze com cache em memória',
      'Persistência de favoritos em arquivo JSON via rotas REST (GET, POST, DELETE)',
      'Modal de detalhes com player de trailers do YouTube e tradução sob demanda'
    ],
    paraQuemE: 'Fãs de filmes, séries e animes que querem organizar e explorar títulos em uma interface estilo streaming de fácil acesso.'
  },
    'analisador-texto': {
    titulo: 'Analisador de Texto',
    categoria: 'fullstack',
    etiqueta: 'Full-Stack & Python',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'Python'],
    problema: 'Ajuda a revisar textos com rapidez, contando palavras, linhas e caracteres e identificando termos repetidos para melhorar a escrita.',
    pontosChave: [
      'Comunicação entre servidor Express e script Python via execFile e stdin',
      'Contagem de linhas, palavras, caracteres, palavra mais longa e frequência de termos',
      'Interface em tema escuro com cards dinâmicos e botão em linear-gradient'
    ],
    paraQuemE: 'Estudantes, redatores, criadores de conteúdo e qualquer pessoa que precise revisar ou analisar textos de forma rápida.'
    },
      'encurtador-links': {
    titulo: 'Encurtador de Links para Devs',
    categoria: 'backend',
    etiqueta: 'Back-End & API REST',
    tecnologias: ['Node.js', 'Express.js', 'JavaScript', 'API REST', 'CLI', 'JSON'],
    problema: 'Organiza e encurta URLs longas de repositórios e deploys com apelidos fáceis de compartilhar, bloqueando domínios não confiáveis por whitelist e contabilizando os acessos.',
    pontosChave: [
      'Rotas REST (GET, POST, DELETE) com suporte a alias opcional e redirecionamento HTTP',
      'Validação de URLs por whitelist de domínios para devs e prevenção de duplicidade (HTTP 409)',
      'Persistência local com contador de cliques em dados.json e utilitário CLI (cli.js) para terminal'
    ],
    paraQuemE: 'Desenvolvedores, estudantes de programação e recrutadores que querem compartilhar links de projetos de forma mais limpa e acompanhar os cliques.'
  },
   'uptime-checker': {
  titulo: 'Uptime Checker – Monitoramento de Sites e APIs',
  categoria: 'fullstack',
  etiqueta: 'Full-Stack & APIs',
  tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'Nodemailer', 'Gmail SMTP'],
  problema: 'Monitora continuamente se sites e APIs estão no ar ou fora do ar, medindo latência e código HTTP em um dashboard dark mode com alertas automáticos por e-mail.',
  pontosChave: [
    'Verificações automáticas em segundo plano com setInterval e timeout via AbortController',
    'Alertas por e-mail com Nodemailer (Gmail SMTP) e lógica anti-spam por mudança de status',
    'CRUD completo com persistência local em JSON (data/sites.json) via módulo fs'
  ],
  paraQuemE: 'Desenvolvedores e equipes que querem acompanhar a disponibilidade de sites e APIs com alertas diretos no e-mail sem depender de bancos externos.'
  }
};

function cabecalhosGithub() {
  const cabecalhos = {
    Accept: 'application/vnd.github+json',
    'User-Agent': `${USUARIO_GITHUB}-sincronizador-portfolio`
  };
  if (TOKEN_GITHUB) {
    cabecalhos.Authorization = `Bearer ${TOKEN_GITHUB}`;
  }
  return cabecalhos;
}

async function buscarRepositoriosMarcados() {
  const url = `https://api.github.com/search/repositories?q=user:${USUARIO_GITHUB}+topic:portfolio&sort=updated&order=desc&per_page=100`;
  const resposta = await fetch(url, { headers: cabecalhosGithub() });
  if (!resposta.ok) {
    throw new Error(`Falha na API do GitHub: ${resposta.status}`);
  }
  const dados = await resposta.json();
  return dados.items || [];
}

async function resolverImagemCapa(repo) {
  if (CAPAS_LOCAIS[repo.name]) {
    return CAPAS_LOCAIS[repo.name];
  }
  const branch = repo.default_branch || 'main';
  const urlPreview = `https://raw.githubusercontent.com/${USUARIO_GITHUB}/${repo.name}/${branch}/preview.png`;
  try {
    const verificacao = await fetch(urlPreview, { method: 'HEAD' });
    if (verificacao.ok) return urlPreview;
  } catch {}
  return `https://opengraph.githubassets.com/1/${USUARIO_GITHUB}/${repo.name}`;
}

function detectarCategoria(repo) {
  const perfil = PERFIS_PROJETOS[repo.name];
  if (perfil?.categoria) return perfil.categoria;

  const topicos = (repo.topics || []).map(t => t.toLowerCase());
  if (topicos.includes('fullstack') || topicos.includes('ia')) return 'fullstack';
  if (topicos.includes('backend') || topicos.includes('node') || topicos.includes('cli')) return 'backend';
  return 'frontend';
}

function formatarTecnologias(repo) {
  const perfil = PERFIS_PROJETOS[repo.name];
  if (perfil?.tecnologias?.length) {
    return perfil.tecnologias;
  }

  const topicos = (repo.topics || [])
    .filter(t => t.toLowerCase() !== 'portfolio')
    .map(t => t.charAt(0).toUpperCase() + t.slice(1));

  const lista = [repo.language, ...topicos].filter(Boolean);
  return lista.length > 0 ? [...new Set(lista)] : ['HTML5', 'CSS3', 'JavaScript'];
}

async function executar() {
  const repositorios = await buscarRepositoriosMarcados();
  const projetosAtualizados = [];

  for (const repo of repositorios) {
    const perfil = PERFIS_PROJETOS[repo.name] || {};
    const categoria = detectarCategoria(repo);
    const imagem = await resolverImagemCapa(repo);

    const etiquetasPadrao = {
      fullstack: 'Full-Stack',
      backend: 'Back-End',
      frontend: 'Front-End'
    };

    projetosAtualizados.push({
      id: repo.id,
      repositorio: repo.name,
      titulo: perfil.titulo || repo.name,
      categoria,
      etiqueta: perfil.etiqueta || etiquetasPadrao[categoria],
      resumoCurto: repo.description || `Projeto ${repo.name} desenvolvido por ${USUARIO_GITHUB}.`,
      problema: perfil.problema || 'Aplicação prática de desenvolvimento web e lógica de programação.',
      pontosChave: perfil.pontosChave || [
        'Interface responsiva e organizada',
        'Código versionado e documentado no GitHub'
      ],
      tecnologias: formatarTecnologias(repo),
      paraQuemE: perfil.paraQuemE || 'Desenvolvedores, estudantes e recrutadores técnicos.',
      imagem,
      imagemAlternativa: `https://opengraph.githubassets.com/1/${USUARIO_GITHUB}/${repo.name}`,
      urlGithub: repo.html_url,
      urlDemo: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : '',
      estrelas: repo.stargazers_count,
      ultimoCommitEm: repo.pushed_at,
      atualizadoEm: repo.updated_at
    });
  }

  await fs.mkdir(path.dirname(CAMINHO_SAIDA), { recursive: true });
  await fs.writeFile(CAMINHO_SAIDA, `${JSON.stringify(projetosAtualizados, null, 2)}\n`, 'utf-8');
  console.log(`Concluído: ${projetosAtualizados.length} projetos sincronizados.`);
}

executar().catch(erro => {
  console.error(erro);
  process.exit(1);
});