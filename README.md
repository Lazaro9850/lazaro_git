# Portfólio de Lázaro Gabriel

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0B1120?logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)

Meu site pessoal: trajetória, linguagens, projetos e contato.

**[Ver o site](https://lazaro9850.github.io/lazaro_git/)**

![Página inicial do portfólio](docs/captura.png)

## Destaques

O site é o meu currículo. Trabalho, faculdade, curso técnico e projetos são quatro linhas coloridas, como em um mapa de
metrô, que atravessam a página e param em cada etapa.

- **Currículo em PDF**: o botão gera uma versão de uma página A4 com os mesmos dados do site
- **Menu de comandos**: <kbd>Ctrl</kbd> + <kbd>K</kbd> leva a qualquer seção ou ação
- **Python e Java lado a lado**: a mesma solução do Beecrowd nas duas linguagens
- **Projetos com filtro** por tecnologia

Tem tema claro e escuro, funciona no celular e pode ser usado só pelo teclado.

## Estrutura

```
src/
├── dados.ts                textos, trajetória e projetos: o site e o PDF saem daqui
├── App.tsx                 ordem das seções
├── index.css               cores, fonte e impressão
├── secoes/                 uma seção da página por arquivo
├── components/
│   ├── linhas.tsx          linhas coloridas e paradas
│   ├── menu.tsx            menu de comandos
│   └── ui/                 componentes do shadcn/ui, adaptados
├── codigos/                soluções do Beecrowd mostradas no site
└── img/                    foto e telas dos projetos
```

Para atualizar o currículo, basta editar [`src/dados.ts`](src/dados.ts).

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
