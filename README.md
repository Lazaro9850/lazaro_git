# Portfólio de Lázaro Gabriel

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0B1120?logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)

Meu site pessoal, com os projetos que desenvolvi e formas de contato.

**[Ver o site](https://lazaro9850.github.io/lazaro_git/)**

![Página inicial do portfólio](docs/captura.png)

## Destaques

O site imita um aparelho: corpo cinza, teclas que afundam e telas escuras. Cada projeto é uma tela que funciona.

- **DeskDeck**: as teclas trocam as telas do tablet, e o volume mostra o toque passando pelo cabo USB
- **Salários**: a mediana real de cada senioridade
- **System Msg**: uma amostra do chat entre duas janelas
- **Beecrowd**: a mesma solução em Python e em Java

Tem tema claro e escuro, funciona no celular e pode ser usado só pelo teclado.

## Estrutura

```
src/
├── App.tsx                 ordem das seções
├── index.css               cores e fontes
├── components/             uma parte da página por arquivo
│   ├── aparelho.tsx        tela e teclas, usadas em todos os projetos
│   └── ui/                 componentes do shadcn/ui, adaptados
├── codigos/                soluções do Beecrowd mostradas no site
└── img/                    foto e telas do DeskDeck
```

## Como executar

Precisa do [Node.js](https://nodejs.org) 22.12 ou mais novo.

```bash
git clone https://github.com/Lazaro9850/lazaro_git.git
cd lazaro_git
npm install
npm run dev
```

`npm run build` gera a versão final na pasta `dist`. A cada push na `main`, o
[workflow de publicação](.github/workflows/deploy.yml) compila e envia o site para o GitHub Pages.

Os componentes de `src/components/ui` vêm do [shadcn/ui](https://ui.shadcn.com) (licença MIT).

## Autor

**Lázaro Gabriel** · [GitHub](https://github.com/Lazaro9850) · [LinkedIn](https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/)
