<pre style="font-size: 0.5rem;">

                              \\\\\\
                           \\\\\\\\\\\\
                          \\\\\\\\\\\\\\\
-------------,-|           |C>   // )\\\\|    .o88b. db   db  .d8b.  db    db  .d8b.  d888888b d888888b d88888b
           ,','|          /    || ,'/////|   d8P  Y8 88   88 d8' '8b 88    88 d8' '8b '~~88~~' '~~88~~' 88'  
---------,','  |         (,    ||   /////    8P      88ooo88 88ooo88 Y8    8P 88ooo88    88       88    88ooooo
         ||    |          \\  ||||//''''|    8b      88~~~88 88~~~88 '8b  d8' 88~~~88    88       88    88~~~~~
         ||    |           |||||||     _|    Y8b  d8 88   88 88   88  '8bd8'  88   88    88       88    88.
         ||    |______      ''''\____/ \      'Y88P' YP   YP YP   YP    YP    YP   YP    YP       YP    Y88888P
         ||    |     ,|         _/_____/ \
         ||  ,'    ,' |        /          |                 ___________________________________________
         ||,'    ,'   |       |         \  |              / \                                           \
_________|/    ,'     |      /           | |             |  |                                            |
_____________,'      ,',_____|      |    | |              \ |      chavatte@duck.com                     |
             |     ,','      |      |    | |                |                       chavatte.vercel.app  |
             |   ,','    ____|_____/    /  |                |    ________________________________________|___
             | ,','  __/ |             /   |                |  /                                            /
_____________|','   ///_/-------------/   |                 \_/____________________________________________/
              |===========,'

</pre>

<div align="center">

<img src="./src/assets/logo_wide.png" alt="VELOCÍFERO: the pact that never stopped" />

# VELOCÍFERO: the pact that never stopped

*o pacto que nunca parou*

> *"Faust did not sell his soul for gold. He sold it for a moment that would never end. Two hundred years later, we sign the exact same contract every single day—only now it comes with an 'Accept' button, an infinite feed, and 12 interest-free installments."*

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25054709.svg)](https://doi.org/10.5281/zenodo.25054709)
[![Version](https://img.shields.io/badge/version-1.0.1-0f172a.svg)](https://github.com/chavatte/wager/releases)
[![License](https://img.shields.io/badge/license-MIT-22c55e.svg)](./LICENSE)

**Live:** [wager.chavatte.dpdns.org](https://wager.chavatte.dpdns.org/)

</div>

---

## English

Bilingual web edition of the essay **VELOCÍFERO: the pact that never stopped** (`wager`), built with semantic **HTML5**, modern **CSS**, and modular **JavaScript (ES Modules)** bundled with **Vite**, with zero heavy runtime dependencies.

Starting from the neologism *velociferisch* coined by **Johann Wolfgang von Goethe** in *Wilhelm Meister’s Journeyman Years* and tracing the wager of *Faust*, the essay examines modern attention economics—infinite feeds, novelty obsession, instant credit, and anxiety—before turning to **Hartmut Rosa’s** concept of **resonance** as a way out.

### Key Features

- **English Default with Instant `EN / PT` Switcher:** Loads in English (`en`) by default, updates `<html lang>`, `<title>`, meta tags, `aria-label` attributes, and cover `alt` text on toggle, and persists the selected language in `localStorage` (`wager_essay_lang`).
- **Decoupled Locale Modules:** Essay strings and structured blocks live in `src/locales/en.js` and `src/locales/pt.js`, keeping `index.html` concise and easy to maintain.
- **Reading Progress & Navigation:** Fixed top progress bar (`#reading-progress`), smooth-scrolling table of contents (`#s1`–`#s7`), and `prefers-reduced-motion` support.
- **Bilingual PDF Editions:** Direct download links to both the English PDF (`./public/articles/velocifero-the-pact-that-never-stopped.pdf`) and the Portuguese PDF (`./public/articles/velocifero-o-pacto-que-nunca-parou.pdf`) according to the active language.
- **Citation Metadata:** Includes a `CITATION.cff` file at the repository root for structured academic and software citation.

### Project Structure

```text
wager/
├── .github/
│   └── FUNDING.yml                                      # Sponsorship configuration
├── public/
│   └── articles/
│       ├── velocifero-o-pacto-que-nunca-parou.pdf       # Portuguese PDF edition
│       └── velocifero-the-pact-that-never-stopped.pdf   # English PDF edition
├── src/
│   ├── assets/
│   │   ├── capa.webp                                    # Cover artwork
│   │   └── logo_wide.png                                # Wide banner logo for documentation and sharing
│   ├── locales/
│   │   ├── en.js                                        # English essay data (default locale)
│   │   └── pt.js                                        # Portuguese essay data
│   ├── script.js                                        # Scroll progress tracker and locale renderer
│   └── style.css                                        # Editorial design system, responsive layout and [hidden] rule
├── .gitignore                                           # Ignored files and directories
├── CITATION.cff                                         # Citation metadata file
├── index.html                                           # Semantic shell, metadata, SVG favicon and mount slots
├── LICENSE                                              # MIT license
├── package.json                                         # Vite scripts and project metadata
├── README.md                                            # Bilingual documentation (EN / PT-BR)
├── vercel.json                                          # Vercel deployment configuration
├── vite.config.js                                       # Vite bundler configuration
└── yarn.lock                                            # Yarn dependency lockfile
```

### Running Locally

```bash
git clone https://github.com/chavatte/wager.git
cd wager
yarn install
yarn dev
```

To build for production and preview:

```bash
yarn build
yarn preview
```

---

## Português

Edição web bilíngue do ensaio **VELOCÍFERO: o pacto que nunca parou** (`wager`), construída com **HTML5** semântico, **CSS** moderno e **JavaScript modular (ES Modules)** empacotado com **Vite**, sem dependências pesadas em tempo de execução.

A partir do termo *velociferisch* cunhado por **Johann Wolfgang von Goethe** em *Os anos de peregrinação de Wilhelm Meister* e da aposta de *Fausto*, o texto analisa a economia da atenção contemporânea — feed infinito, economia da novidade, crédito instantâneo e ansiedade — e aponta a **ressonância** de **Hartmut Rosa** como saída.

### Recursos da Edição Web

- **Inglês como Padrão com Seletor `EN / PT`:** Inicia em inglês (`en`) por padrão, atualiza `<html lang>`, `<title>`, meta tags, rótulos `aria-label` e o `alt` da capa ao alternar o idioma, salvando a preferência em `localStorage` (`wager_essay_lang`).
- **Textos Separados por Idioma:** Os conteúdos e blocos estruturados ficam em `src/locales/en.js` e `src/locales/pt.js`, mantendo o `index.html` limpo e fácil de revisar.
- **Progresso de Leitura e Sumário:** Barra superior de progresso (`#reading-progress`), navegação por âncoras (`#s1` a `#s7`) com rolagem suave e respeito a `prefers-reduced-motion`.
- **Edições em PDF Bilíngues:** Links diretos para download da versão em inglês (`./public/articles/velocifero-the-pact-that-never-stopped.pdf`) e em português (`./public/articles/velocifero-o-pacto-que-nunca-parou.pdf`), acompanhando o idioma selecionado.
- **Metadados de Citação:** Conta com o arquivo `CITATION.cff` na raiz para citação estruturada do projeto.

### Estrutura do Projeto

```text
wager/
├── .github/
│   └── FUNDING.yml                                      # Configuração de apoios/patrocínio
├── public/
│   └── articles/
│       ├── velocifero-o-pacto-que-nunca-parou.pdf       # Edição em PDF em português
│       └── velocifero-the-pact-that-never-stopped.pdf   # Edição em PDF em inglês
├── src/
│   ├── assets/
│   │   ├── capa.webp                                    # Ilustração de capa
│   │   └── logo_wide.png                                # Banner horizontal para documentação e divulgação
│   ├── locales/
│   │   ├── en.js                                        # Conteúdo completo em inglês (idioma padrão)
│   │   └── pt.js                                        # Conteúdo completo em português
│   ├── script.js                                        # Barra de progresso e renderização dos idiomas
│   └── style.css                                        # Design system editorial, responsividade e regra [hidden]
├── .gitignore                                           # Arquivos e pastas ignorados pelo Git
├── CITATION.cff                                         # Arquivo de metadados para citação
├── index.html                                           # Estrutura base, metadados, favicon SVG e slots de conteúdo
├── LICENSE                                              # Licença MIT
├── package.json                                         # Scripts do Vite e metadados do pacote
├── README.md                                            # Documentação bilíngue (EN / PT-BR)
├── vercel.json                                          # Configuração de deploy na Vercel
├── vite.config.js                                       # Configuração do Vite
└── yarn.lock                                            # Lockfile de dependências do Yarn
```

### Como Executar Localmente

```bash
git clone https://github.com/chavatte/wager.git
cd wager
yarn install
yarn dev
```

Para gerar o build de produção e testar localmente:

```bash
yarn build
yarn preview
```

---

## Sources & References / Fontes e Referências

- **Goethe, Johann Wolfgang von** — *Faust* (*Fausto*) & *Wilhelm Meister’s Journeyman Years* (*Os anos de peregrinação de Wilhelm Meister*).
- **Rosa, Hartmut** — *Social Acceleration* (*Aceleração social*, 2005) & *Resonance* (*Ressonância*, 2016).
- **Jaeger, Michael** — *"A aposta de Fausto e o processo da Modernidade"* (*Estudos Avançados*, 2007).
- **Berman, Marshall** — *Tudo que é sólido desmancha no ar* (1982).
- **Binswanger, Hans Christoph** — *Dinheiro e Magia* (1985).
- **Norton, Bryan** — *"Veloziferisch (Velociferian)"* (*Goethe-Lexicon of Philosophical Concepts*, University of Pittsburgh).

## License / Licença

Licensed under the **MIT License** / Licenciado sob a **Licença MIT**.  
**VELOCÍFERO · João Carlos Chavatte** — [home.chavatte.dpdns.org](https://home.chavatte.dpdns.org/)
