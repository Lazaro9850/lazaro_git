/* Troca a tela do tablet do DeskDeck, pelos botões ou tocando nas abas da imagem. */

const LEGENDAS = {
    painel: "CPU, GPU, memória, disco e rede em tempo real, com controles de música e volume.",
    apps: "Os apps fixados na barra de tarefas do PC. Um toque no tablet abre no computador.",
    processos: "Os programas que mais pesam no PC, como no Gerenciador de Tarefas.",
    jarvis: "Assistente de voz: bata 5 palmas ou toque em Falar para abrir apps e fazer perguntas.",
};

const abas = [...document.querySelectorAll('[role="tab"]')];
const tela = document.getElementById("tela");
const imagem = document.getElementById("tela-imagem");
const legenda = document.getElementById("legenda");

function mostrar(nome) {
    for (const aba of abas) {
        const ativa = aba.dataset.tela === nome;
        aba.setAttribute("aria-selected", ativa);
        aba.tabIndex = ativa ? 0 : -1;
        if (ativa) {
            tela.setAttribute("aria-labelledby", aba.id);
            imagem.alt = `Tela ${aba.textContent} do DeskDeck`;
        }
    }
    imagem.src = `img/deskdeck-${nome}.webp`;
    legenda.textContent = LEGENDAS[nome];
}

for (const alvo of document.querySelectorAll("[data-tela]")) {
    alvo.addEventListener("click", () => mostrar(alvo.dataset.tela));
}

// Setas do teclado percorrem as abas.
document.querySelector('[role="tablist"]').addEventListener("keydown", (evento) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
    if (!passo) return;
    evento.preventDefault();
    const atual = abas.indexOf(document.activeElement);
    const proxima = abas[(atual + passo + abas.length) % abas.length];
    proxima.focus();
    mostrar(proxima.dataset.tela);
});

// Carrega as outras telas antes, para a troca ser imediata.
window.addEventListener("load", () => {
    for (const nome of Object.keys(LEGENDAS)) new Image().src = `img/deskdeck-${nome}.webp`;
});
