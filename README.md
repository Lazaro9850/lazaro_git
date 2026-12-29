# Portfólio de Lázaro Gabriel

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Motion](https://img.shields.io/badge/Motion-FFF312?logo=motion&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0B1120?logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)

Meu portfólio em forma de álbum de figurinhas.

**[Ver o site](https://lazaro9850.github.io/lazaro_git/)**

![Página inicial do portfólio](docs/captura.png)

## Destaques

O site é um álbum de figurinhas. Um pacotinho se abre na capa, e as figurinhas se colam sozinhas conforme a página rola.

- **Carreira**: trabalho, faculdade e curso técnico em figurinhas metalizadas, que brilham com o mouse
- **Escalação**: as tecnologias entram em campo como um time, com back-end na defesa e front-end nas pontas. Cada projeto
  é uma jogada, que mostra por quais tecnologias passou
- **Projetos**: quatro figurinhas grandes, com links para o site e o código
- **Falta você**: quem visita faz a própria figurinha, completa o álbum e já chama no WhatsApp ou por e-mail
- **Currículo em PDF**: para quem tem pressa, um botão gera uma página A4 com os mesmos dados
- **Menu de comandos**: <kbd>Ctrl</kbd> + <kbd>K</kbd> leva a qualquer seção ou ação

Funciona no celular, pelo teclado e com as animações reduzidas do sistema. Os escudos são desenhos feitos para o álbum, não
os logotipos das instituições.

## Estrutura

```
src/
├── dados.ts                textos, carreira, time e projetos: o site e o PDF saem daqui
├── lib/album.ts            catálogo de figurinhas e quais já foram coladas
├── secoes/                 uma página do álbum por arquivo
├── components/
│   ├── pacotinho.tsx       pacotinho da capa
│   ├── figurinha.tsx       papel, brilho e espaço onde a figurinha é colada
│   ├── arte.tsx            camisas, escudos e desenhos
│   └── ui/                 componentes do shadcn/ui, adaptados
└── img/                    foto e telas dos projetos
```

Para atualizar o conteúdo, basta editar [`src/dados.ts`](src/dados.ts).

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
