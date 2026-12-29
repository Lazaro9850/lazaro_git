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

- **Foto em partículas**: a foto é desenhada com milhares de pontos em WebGL2 e fica presa na tela enquanto a página rola.
  Ao rolar, a mesma areia cai em camadas que contam a carreira e depois forma as palavras Python e Django, costuradas por uma cobra que não para
- **Rolagem**: as três telas da abertura mudam junto com a página, para baixo e para cima. Quem para no meio de uma troca é levado até a tela mais próxima.
- **Teclado 3D**: cada tecla é uma tecnologia e conta onde ela foi usada, com som gravado de teclas de verdade, que dá para desligar. Usa three.js, baixado só depois que a abertura termina.
- **Projetos**: uma lista em letras gigantes, em que a tela de cada projeto segue o mouse sem cobrir o nome. O texto principal
  é para qualquer pessoa, e **Como foi feito** traz as decisões técnicas
- **Currículo em PDF**: uma página A4 para baixar, gerada a partir dos mesmos dados
- **Menu**: também abre com <kbd>Ctrl</kbd> + <kbd>K</kbd> e encontra projetos pela tecnologia

Funciona no celular, pelo teclado e com as animações reduzidas do sistema. O HTML já sai pronto do build, para buscadores. Sem
WebGL2, a foto aparece como imagem comum; sem JavaScript, a página mostra o currículo.

## Estrutura

```
src/
├── dados.ts                textos, carreira e projetos: o site e o PDF saem daqui
├── lib/teclado.ts          monta o teclado 3D com three.js
├── lib/particulas.ts       transforma desenhos em pontos e anima com WebGL2
├── secoes/                 abertura, projetos, contato e currículo
├── components/
│   ├── retrato.tsx         foto em partículas da abertura
│   ├── menu.tsx            menu de comandos
│   └── ui/                 componentes do shadcn/ui, adaptados
└── img/                    foto e telas dos projetos
scripts/                    geração do HTML e do currículo em PDF
testes/                     conferência da versão gerada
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

`npm run build` gera a versão final na pasta `dist`, e `npm test` confere textos, links e arquivos dela e clica nos botões da abertura. Depois de mudar
`src/dados.ts`, rode também `npm run curriculo` para atualizar o PDF (os dois usam o Chrome ou o Edge instalado).

A cada push na `main`, o
[workflow de publicação](.github/workflows/deploy.yml) compila e envia o site para o GitHub Pages.

Os componentes de `src/components/ui` vêm do [shadcn/ui](https://ui.shadcn.com) (licença MIT).

## Autor

**Lázaro Gabriel** · [GitHub](https://github.com/Lazaro9850) · [LinkedIn](https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/)
