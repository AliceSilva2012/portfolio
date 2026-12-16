# 💻 Portfólio Interativo — Alice Silva Pereira

<img width="1440" height="900" alt="Preview do Portfólio Interativo" src="https://github.com/user-attachments/assets/0c3e2613-0b72-4a77-90d2-0c2840d5998e" />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub Bot](https://img.shields.io/badge/GitHub_Bot-24292F?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## ⚙️ Sobre o projeto

Meu portfólio pessoal desenvolvido para apresentar um pouco de quem sou, minha jornada, minhas estatísticas e meus projetos Full-Stack, Front-End e automações de forma interativa, unindo estética retrô inspirada no **PlayStation 2**, um **mini-terminal interativo (`AliceOS`)** e um pipeline de **sincronização automática com a API do GitHub** (bot).

---

## ✨ Funcionalidades Principais

- **Sincronização Automática via GitHub Actions:** Um workflow agendado (`scripts/syncProjetos.js`) consulta diariamente os repositórios públicos marcados com o tópico `portfolio`, extrai metadados e descrições oficiais do GitHub e gera o arquivo estático `data/projetos.json`.
- **Catálogo Dinâmico com Filtros e Busca Inteligente:**
  - Filtragem instantânea por categoria (**Todos**, **Full-Stack & IA**, **Back-End & CI/CD** e **Front-End**).
  - Busca por palavra inteira com Expressões Regulares (evitando falsos positivos como encontrar `"api"` dentro de `"cardápio"`).
  - Ordenação por **Mais recentes**, **Mais estrelados** ou **Ordem alfabética**.
- **Modais de Detalhes Padronizados:** Ao clicar em qualquer card ou em **Ver Detalhes**, um modal exibe a ficha técnica completa do projeto (problema que resolve, funcionalidades principais, público-alvo, tecnologias utilizadas e links para demo e código-fonte).
- **Terminal Interativo (`AliceOS`):** Console funcional embutido na página com comandos reais (`help`, `sobre`, `skills`, `projetos`, `github`, `clear`) e dezenas de *easter eggs* escondidos (`ps2`, `jarvis`, `matrix`, `zelda`, `pokemon`, `tony stark`, entre outros).
- **Animações de Scroll Reveal e Ambiente Imersivo:** Entrada nítida e escalonada das seções e cards conforme a rolagem da página (`IntersectionObserver`), vídeo de fundo temático de PS2 (`ps2.mp4`), efeito de digitação dinâmica (*typewriter*) e layout responsivo.

---

## 🏗️ Arquitetura de Sincronização

```mermaid
flowchart LR
    A[Repositórios GitHub<br/>topic: portfolio] -->|GitHub REST API| B[GitHub Actions<br/>scripts/syncProjetos.js]
    B -->|Metadados + Perfis Técnicos| C[(data/projetos.json)]
    C -->|Fetch Client-Side| D[Front-End<br/>index.html + script.js]
    D --> E[Cards, Filtros & Modais]
```

---

## 🚀 Projetos em Destaque

| Projeto | Categoria | Descrição | Tecnologias | Links |
| :--- | :--- | :--- | :--- | :--- |
| **NexSteam** | Full-Stack & APIs | Catálogo full-stack de filmes, séries e animes com buscas paralelas, trailers e persistência de favoritos em JSON. | HTML5, CSS3, JavaScript, Node.js, Express.js, Wikipedia API, TVMaze API | [Repositório](https://github.com/AliceSilva2012/nexsteam) |
| **J.A.R.V.I.S.** | Full-Stack & IA | Assistente virtual de voz com interface Reator Arc, Web Speech API e back-end integrado à Groq API. | HTML5, CSS3, JavaScript, Node.js, Express.js, Groq API, Web Speech API | [Repositório](https://github.com/AliceSilva2012/agente-ia) |
| **Conversa com Terminal** | Full-Stack & Node.js | Terminal web interativo com arquitetura cliente-servidor simulando uma linha de comando no navegador. | HTML5, CSS3, JavaScript, Node.js, Express.js | [Repositório](https://github.com/AliceSilva2012/teste_node-js) |
| **Previsão do Tempo Inteligente** | Front-End & IA | Consulta climática em tempo real combinada com sugestões personalizadas de vestuário via IA. | HTML5, CSS3, JavaScript, API Clima, Groq API | [Repositório](https://github.com/AliceSilva2012/previsao_tempo) |
| **Spotify Web Clone** | Front-End & API | Player web responsivo inspirado no Spotify com busca de artistas e prévias de 30s via API do iTunes. | HTML5, CSS3, JavaScript, iTunes API | [Repositório](https://github.com/AliceSilva2012/spotify) |
| **Pokédex Web** | Front-End & API | Enciclopédia interativa de Pokémon consumindo sprites, numeração e tipos elementais da PokéAPI. | HTML5, CSS3, JavaScript, PokéAPI | [Repositório](https://github.com/AliceSilva2012/pokedex) |
| **PixelHub** | Front-End & UI | Vitrine web interativa com identidade visual gamer e retrô para jogos e experiências clássicas. | HTML5, CSS3, JavaScript | [Repositório](https://github.com/AliceSilva2012/pixelhub) |
| **SenseFire** | Front-End & S.T.E.A.M. | Plataforma web dedicada ao monitoramento ambiental e alerta precoce contra incêndios florestais. | HTML5, CSS3, JavaScript, IoT / Sensores | [Repositório](https://github.com/AliceSilva2012/projetoSTEAM) |
| **DeliveryHub** | Front-End & E-commerce | Site responsivo de delivery de hambúrgueres artesanais com cardápio categorizado e pedidos via WhatsApp. | HTML5, CSS3, JavaScript | [Repositório](https://github.com/AliceSilva2012/deliveryhub) |
| **Blog Literário Selibi** | Front-End & Conteúdo | Blog literário responsivo focado em leitura confortável, resenhas e recomendações de livros. | HTML5, CSS3, JavaScript | [Repositório](https://github.com/AliceSilva2012/selibi) |
| **Omnitrix Web Interativo** | Front-End & Animações | Simulador web interativo inspirado no Omnitrix com animações CSS3 e manipulação de eventos e áudio. | HTML5, CSS3, JavaScript | [Repositório](https://github.com/AliceSilva2012/ominitrix) |
| **Trainer Wiki** | Front-End & Catálogo | Catálogo web temático inspirado em dispositivos portáteis reunindo perfis e equipes de treinadores. | HTML5, CSS3, JavaScript | [Repositório](https://github.com/AliceSilva2012/trainer-wiki) |

---

## 🌎 Teste meu projeto no seu navegador!

- **🔗 Portfólio Interativo:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://portfolio-web-neon-one.vercel.app/)

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org) (v18 ou superior recomendada) instalado na máquina (apenas caso queira rodar o script de sincronização com o GitHub).
- Extensão **Live Server** instalada no VS Code (necessária para carregar o arquivo `data/projetos.json` via `fetch` sem bloqueio de CORS do navegador).

### ☕ Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/AliceSilva2012/portfolio.git](https://github.com/AliceSilva2012/portfolio.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd portfolio
   ```

3. **Atualize a lista de projetos com o GitHub (opcional):**
   Como o arquivo `data/projetos.json` já vem preenchido, este passo só é necessário se você quiser puxar novos projetos marcados com o tópico `portfolio` na minha conta do GitHub:
   ```bash
   node scripts/syncProjetos.js
   ```

4. **Inicie a interface Front-end:**
   - Abra a pasta no **VS Code**, clique com o botão direito no arquivo `index.html` e selecione **Open with Live Server**.
   - Navegue pelos cards, teste os filtros e a barra de busca inteligente.
   - Explore o **terminal AliceOS** digitando `help` (e tente encontrar os *easter eggs* escondidos!).

---

## 📂 Estrutura do Projeto

```text
portfolio/
├── .github/
│   └── workflows/
│       └── update-portfolio.yml   # Automação diária via GitHub Actions
├── data/
│   └── projetos.json              # Base gerada automaticamente com os projetos
├── img/                           # Imagens de capa e previews dos projetos
├── scripts/
│   └── syncProjetos.js            # Script Node.js de coleta e padronização
├── index.html                     # Estrutura semântica e modais
├── styles.css                     # Estilização responsiva e tema escuro/PS2
├── script.js                      # Terminal AliceOS, filtros, busca e renderização
├── ps2.mp4                        # Vídeo de fundo da seção principal
└── README.md
```

---

## 👩‍💻 Contribuidora

Desenvolvido por **Alice Silva Pereira** 🚀🚀🚀
