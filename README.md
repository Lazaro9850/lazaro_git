# Portfólio de Lázaro Gabriel

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Motion](https://img.shields.io/badge/Motion-FFF312?logo=motion&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0B1120?logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)

Minha carreira, minhas tecnologias e meus projetos em uma página com cara de capa de revista.

**[Ver o site](https://lazaro9850.github.io/lazaro_git/)**

![Página inicial do portfólio](docs/captura.png)

## Destaques

- **Foto em partículas**: a foto é desenhada com milhares de pontos em WebGL2, que desviam do mouse. Ela fica presa na tela
  enquanto a página rola, e os pontos se reorganizam até formar as palavras Python e Java
- **Projetos**: uma lista em letras gigantes, em que a tela de cada projeto aparece seguindo o mouse
- **Currículo em PDF**: para quem tem pressa, um botão gera uma página A4 com os mesmos dados
- **Menu de comandos**: <kbd>Ctrl</kbd> + <kbd>K</kbd> leva a qualquer seção ou ação

Funciona no celular, pelo teclado e com as animações reduzidas do sistema. Sem WebGL2, a foto aparece como imagem comum.

## Estrutura

```
src/
├── dados.ts                textos, carreira e projetos: o site e o PDF saem daqui
├── lib/particulas.ts       transforma desenhos em pontos e anima com WebGL2
├── secoes/                 abertura, projetos, contato e currículo
├── components/
│   ├── retrato.tsx         foto em partículas da abertura
│   ├── menu.tsx            menu de comandos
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
