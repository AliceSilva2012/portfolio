# 💻 Portfólio Interativo — Alice Silva Pereira

<img width="1440" height="900" alt="Preview do Portfólio Interativo" src="[https://github.com/user-attachments/assets/3ef647c9-d4c6-429e-a77d-c9faa76211df](https://github.com/user-attachments/assets/3ef647c9-d4c6-429e-a77d-c9faa76211df)" />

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

Esse é o meu portfólio pessoal, desenvolvido para apresentar um pouco sobre mim, minha jornada, minhas estatísticas e meus projetos de forma interativa. Nele, consegui unir aquela estética retrô nostálgica inspirada no PlayStation 2, uma interface moderna com **sidebar fixa** e navegação por ScrollSpy, um mini-terminal interativo (`AliceOS`) e um pipeline de sincronização automática com a API do GitHub.

---

## 🌎 Teste meu projeto no seu navegador!

- **🔗 Portfólio Interativo:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://portfolio-web-neon-one.vercel.app/)

> [!TIP]
> Quer rodar na sua máquina? Veja o passo a passo na seção [Como Executar o Projeto Localmente](#-como-executar-o-projeto-localmente) abaixo.

---

## ✨ Funcionalidades Principais

- **Sidebar Fixa com ScrollSpy e Hero Unificado:** Navegação lateral fixa (que se adapta para barra superior compacta no celular) destacando automaticamente a seção ativa conforme a rolagem da página, com as seções **Início** e **Sobre Mim** reunidas logo na tela inicial junto com tags de tecnologias e botões de ação rápida.
- **Sincronização Automática via GitHub Actions:** Um workflow agendado (`scripts/syncProjetos.js`) consulta diariamente os repositórios públicos marcados com a tag `portfolio`, extrai metadados e descrições oficiais do GitHub e gera o arquivo estático `data/projetos.json`.
- **Catálogo Dinâmico com Filtros e Busca Inteligente:**
  - Filtragem instantânea por categoria (**Todos**, **Full-Stack & IA**, **Back-End & CI/CD** e **Front-End**).
  - Busca por palavra inteira com Expressões Regulares (evitando falsos positivos como encontrar `"api"` dentro de `"cardápio"`).
  - Ordenação por **Mais recentes**, **Mais estrelados** ou **Ordem alfabética**.
- **Modais de Detalhes Padronizados:** Ao clicar em qualquer card ou em **Ver Detalhes**, um modal exibe a ficha técnica completa do projeto (problema que resolve, funcionalidades principais, público-alvo, tecnologias utilizadas e links para demo e código-fonte).
- **Terminal Interativo (`AliceOS`):** Console funcional embutido na página com comandos reais (`help`, `sobre`, `skills`, `projetos`, `github`, `clear`) e dezenas de *easter eggs* escondidos (`ps2`, `jarvis`, `matrix`, `zelda`, `pokemon`, `tony stark`, entre outros).
- **Animações de Scroll Reveal e Ambiente Imersivo:** Entrada nítida e escalonada das seções e cards conforme a rolagem da página (`IntersectionObserver`), vídeo de fundo temático de PS2 (`ps2.mp4`), efeito de digitação dinâmica (*typewriter*) e estatísticas do GitHub em tempo real com animação da cobrinha das contribuições.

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

## 💻 Comandos do `AliceOS`

| Comando | O que faz |
| :--- | :--- |
| `help` | Lista os comandos disponíveis no terminal |
| `sobre` | Mostra um resumo sobre mim e minha trajetória |
| `skills` | Exibe as tecnologias que eu mais uso |
| `projetos` | Resume os principais projetos do catálogo |
| `github` | Exibe o link direto para o meu perfil do GitHub |
| `clear` | Limpa a tela do terminal |

> [!TIP]
> Existem vários *easter eggs* escondidos no terminal (tente digitar `ps2`, `matrix`, `jarvis`, `zelda`, `pokemon` ou `tony stark`). 👀👀

---

## 📊 Como um novo projeto entra no portfólio?

1. O repositório é criado no GitHub com o tópico `portfolio`.
2. Diariamente (ou sob demanda), o workflow do **GitHub Actions** executa `scripts/syncProjetos.js`.
3. O script coleta os metadados oficiais via GitHub REST API, cruza com os perfis técnicos e atualiza o arquivo `data/projetos.json`.
4. O front-end consome o JSON atualizado automaticamente e renderiza os cards, filtros e modais.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org) (v18 ou superior recomendada) instalado na máquina (apenas caso queira rodar o script de sincronização com o GitHub).
- Extensão **Live Server** instalada no VS Code (necessária para carregar o arquivo `data/projetos.json` via `fetch` sem bloqueio de CORS do navegador).

### ☕ Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/portfolio.git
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
   - **No VS Code:** clique com o botão direito em `index.html` e selecione **Open with Live Server**.
   - **Via terminal (opcional):** rode um servidor estático na pasta, como `npx serve` ou `python3 -m http.server`.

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
├── index.html                     # Estrutura semântica, sidebar e modais
├── styles.css                     # Estilização responsiva, sidebar e tema escuro/PS2
├── script.js                      # Terminal AliceOS, ScrollSpy, filtros, busca e renderização
├── ps2.mp4                        # Vídeo de fundo da seção principal
└── README.md
```

<div align="center">
  <p>Desenvolvido por <b>Alice Silva Pereira</b> 🚀</p>
  <p>Gostou? Dá uma estrela no repositório! (⭐️ quero pegar conquistas)<br>
    <a href="[https://github.com/AliceSilva2012?tab=repositories](https://github.com/AliceSilva2012?tab=repositories)">Ou explore meus outros repositórios.</a>
  </p>
</div>
