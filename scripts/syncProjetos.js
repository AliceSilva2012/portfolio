import fs from 'node:fs/promises';
import path from 'node:path';

const USUARIO_GITHUB = 'AliceSilva2012';
const CAMINHO_SAIDA = path.resolve('data/projetos.json');
const TOKEN_GITHUB = process.env.GITHUB_TOKEN || '';
const CHAVE_GROQ = process.env.GROQ_API_KEY || '';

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
  'trainer-wiki': './img/projeto11.png'
};

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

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

async function lerProjetosExistentes() {
  try {
    const conteudo = await fs.readFile(CAMINHO_SAIDA, 'utf-8');
    const convertido = JSON.parse(conteudo);
    return Array.isArray(convertido) ? convertido : [];
  } catch {
    return [];
  }
}

async function buscarRepositoriosMarcados() {
  const url = `https://api.github.com/search/repositories?q=user:${USUARIO_GITHUB}+topic:portfolio&sort=updated&order=desc&per_page=100`;
  const resposta = await fetch(url, { headers: cabecalhosGithub() });
  if (!resposta.ok) {
    throw new Error(`Falha na API de Busca do GitHub: ${resposta.status} ${await resposta.text()}`);
  }
  const dados = await resposta.json();
  return dados.items || [];
}

async function buscarReadme(nomeRepo) {
  const url = `https://api.github.com/repos/${USUARIO_GITHUB}/${nomeRepo}/readme`;
  const resposta = await fetch(url, { headers: cabecalhosGithub() });
  if (!resposta.ok) {
    return '';
  }
  const dados = await resposta.json();
  if (!dados.content) {
    return '';
  }
    return Buffer.from(dados.content, 'base64').toString('utf-8').slice(0, 3000);
}

async function resolverImagemCapa(repo) {
  const branch = repo.default_branch || 'main';
  const urlPreview = `https://raw.githubusercontent.com/${USUARIO_GITHUB}/${repo.name}/${branch}/preview.png`;
  try {
    const verificacao = await fetch(urlPreview, { method: 'HEAD' });
    if (verificacao.ok) {
      return urlPreview;
    }
  } catch {}
  if (CAPAS_LOCAIS[repo.name]) {
    return CAPAS_LOCAIS[repo.name];
  }
  return `https://opengraph.githubassets.com/1/${USUARIO_GITHUB}/${repo.name}`;
}

function montarPrompt(repo, readme) {
  return `Analise os metadados e o README de um repositório do GitHub e retorne APENAS um objeto JSON válido em português do Brasil (pt-BR), sem markdown e sem texto extra.

Schema obrigatório:
{
  "titulo": "Nome limpo e atrativo do projeto",
  "categoria": "fullstack" | "backend" | "frontend",
  "etiqueta": "Rótulo curto da tag, ex: Full-Stack & IA, Back-End & CI/CD, Front-End & API",
  "resumoCurto": "Resumo técnico direto em 2 a 3 frases sobre o que o projeto faz e tecnologias principais.",
  "problema": "Qual problema real essa aplicação resolve em 1 a 2 frases.",
  "pontosChave": ["Funcionalidade 1", "Funcionalidade 2", "Funcionalidade 3"],
  "tecnologias": ["Tech 1", "Tech 2", "Tech 3"],
  "paraQuemE": "Público-alvo ou cenário de uso ideal em 1 frase."
}

Regras de categorização:
- Use "fullstack" se envolver Back-End + Front-End ou integração com IA/LLMs (Groq, OpenRouter).
- Use "backend" se for API REST pura, CLI em Node.js, automação ou pipeline CI/CD sem interface web principal.
- Use "frontend" se for aplicação web client-side (HTML, CSS, JS, consumo de APIs no navegador).

Metadados do repositório:
- Nome: ${repo.name}
- Descrição: ${repo.description || 'Sem descrição'}
- Linguagem principal: ${repo.language || 'Não informada'}
- Tópicos: ${(repo.topics || []).join(', ')}
- Homepage: ${repo.homepage || 'Nenhuma'}

Conteúdo do README.md:
${readme || 'README não disponível.'}`;
}

async function selecionarModeloGroq() {
  const preferencia = [
    'llama-3.3-70b-versatile',
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'llama-3.1-8b-instant',
    'gemma2-9b-it'
  ];
  try {
    const resposta = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${CHAVE_GROQ}` }
    });
    if (resposta.ok) {
      const dados = await resposta.json();
      const disponiveis = (dados.data || []).map(m => m.id);
      const escolhido = preferencia.find(id => disponiveis.includes(id))
        || disponiveis.find(id => !id.includes('whisper') && !id.includes('guard') && !id.includes('tts'));
      if (escolhido) return escolhido;
    }
  } catch {}
  return 'llama-3.1-8b-instant';
}

async function gerarComGroq(prompt) {
  const modelo = await selecionarModeloGroq();
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    const resposta = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${CHAVE_GROQ}`
      },
      body: JSON.stringify({
        model: modelo,
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'Você é um engenheiro de software sênior que documenta portfólios técnicos em JSON estrito.'
          },
          { role: 'user', content: prompt }
        ]
      })
    });

    if (resposta.status === 429 && tentativa < 3) {
      console.warn(`Limite de tokens da Groq atingido. Aguardando 15s (tentativa ${tentativa}/3)...`);
      await esperar(15000);
      continue;
    }

    if (!resposta.ok) {
      throw new Error(`Erro na Groq API (${modelo}) ${resposta.status}: ${await resposta.text()}`);
    }

    const dados = await resposta.json();
    return JSON.parse(dados.choices[0].message.content);
  }
}

function normalizarDadosIa(bruto, repo) {
  const categoriasPermitidas = new Set(['fullstack', 'backend', 'frontend']);
  const categoria = categoriasPermitidas.has(bruto.categoria) ? bruto.categoria : 'frontend';
  return {
    titulo: typeof bruto.titulo === 'string' && bruto.titulo.trim() ? bruto.titulo.trim() : repo.name,
    categoria,
    etiqueta: typeof bruto.etiqueta === 'string' && bruto.etiqueta.trim() ? bruto.etiqueta.trim() : 'Projeto',
    resumoCurto: typeof bruto.resumoCurto === 'string' ? bruto.resumoCurto.trim() : (repo.description || ''),
    problema: typeof bruto.problema === 'string' ? bruto.problema.trim() : 'Automação e prática de engenharia de software.',
    pontosChave: Array.isArray(bruto.pontosChave) ? bruto.pontosChave.slice(0, 4).map(String) : [],
    tecnologias: Array.isArray(bruto.tecnologias) ? bruto.tecnologias.map(String) : [repo.language].filter(Boolean),
    paraQuemE: typeof bruto.paraQuemE === 'string' ? bruto.paraQuemE.trim() : 'Desenvolvedores e recrutadores técnicos.'
  };
}

function metadadosPadrao(repo) {
  return normalizarDadosIa(
    {
      titulo: repo.name,
      categoria: repo.language === 'JavaScript' ? 'frontend' : 'backend',
      etiqueta: repo.language || 'GitHub',
      resumoCurto: repo.description || `Repositório ${repo.name} desenvolvido por ${USUARIO_GITHUB}.`,
      problema: 'Aplicação prática de desenvolvimento web e automação.',
      pontosChave: ['Código versionado no GitHub', 'Estrutura modular e documentada'],
      tecnologias: [repo.language, ...(repo.topics || []).filter(t => t !== 'portfolio')].filter(Boolean),
      paraQuemE: 'Estudantes e desenvolvedores interessados no ecossistema JavaScript.'
    },
    repo
  );
}

async function gerarResumoProjeto(repo, readme) {
  const prompt = montarPrompt(repo, readme);
  if (CHAVE_GROQ) {
    try {
      const convertido = await gerarComGroq(prompt);
      return {
        geradoPorIa: true,
        dadosIa: normalizarDadosIa(convertido, repo)
      };
    } catch (erro) {
      console.warn(`Falha na Groq para ${repo.name}: ${erro.message}`);
    }
  }
  return {
    geradoPorIa: false,
    dadosIa: metadadosPadrao(repo)
  };
}

async function executar() {
  const listaExistente = await lerProjetosExistentes();
  const mapaExistente = new Map(listaExistente.map(item => [item.repositorio, item]));
  const repositorios = await buscarRepositoriosMarcados();

  const projetosAtualizados = [];

  for (const repo of repositorios) {
    const emCache = mapaExistente.get(repo.name);
    const semAlteracoes =
      emCache &&
      emCache.geradoPorIa !== false &&
      emCache.ultimoCommitEm === repo.pushed_at &&
      emCache.urlDemo === (repo.homepage || '');

    if (semAlteracoes) {
      projetosAtualizados.push({
        ...emCache,
        estrelas: repo.stargazers_count,
        atualizadoEm: repo.updated_at
      });
      console.log(`[CACHE] ${repo.name} sem novos commits.`);
      continue;
    }

    console.log(`[SINCRONIZANDO] Processando ${repo.name}...`);
    const [readme, imagem] = await Promise.all([
      buscarReadme(repo.name),
      resolverImagemCapa(repo)
    ]);
    const { geradoPorIa, dadosIa } = await gerarResumoProjeto(repo, readme);

    projetosAtualizados.push({
      id: repo.id,
      repositorio: repo.name,
      geradoPorIa,
      ...dadosIa,
      imagem,
      imagemAlternativa: `https://opengraph.githubassets.com/1/${USUARIO_GITHUB}/${repo.name}`,
      urlGithub: repo.html_url,
      urlDemo: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : '',
      estrelas: repo.stargazers_count,
      ultimoCommitEm: repo.pushed_at,
      atualizadoEm: repo.updated_at
    });

    await esperar(2000);
  }

  await fs.mkdir(path.dirname(CAMINHO_SAIDA), { recursive: true });
  await fs.writeFile(CAMINHO_SAIDA, `${JSON.stringify(projetosAtualizados, null, 2)}\n`, 'utf-8');
  console.log(`Concluído: ${projetosAtualizados.length} projetos salvos em data/projetos.json.`);
}

executar().catch(erro => {
  console.error(erro);
  process.exit(1);
});
