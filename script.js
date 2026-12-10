const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");
const iniciar = document.getElementById("iniciar");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const fotoJogador = new Image();
fotoJogador.src = "assets/images/EU.jpeg";
const terminal = document.getElementById("terminal");
const resposta = document.getElementById("resposta");
const feedbackTerminal = document.getElementById("feedbackTerminal");
const codigoCriptografado = document.getElementById("codigoCriptografado");
const formTerminal = document.getElementById("formTerminal");
const fecharTerminal = document.getElementById("fecharTerminal");
const tutorial = document.getElementById("tutorial");
const janelaTutorial = document.getElementById("janelaTutorial");
const fecharTutorial = document.getElementById("fecharTutorial");
const inventario = [];
const nomeFase = document.getElementById("nomeFase");
const listaItens = document.getElementById("listaItens");
const creditos = document.getElementById("creditos");
const janelaCreditos = document.getElementById("janelaCreditos");
const fecharCreditos = document.getElementById("fecharCreditos");
const instrucaoTerminal = document.getElementById("instrucaoTerminal");
const statusCombate = document.getElementById("statusCombate");
const vidasJogador = document.getElementById("vidasJogador");
const vidasRival = document.getElementById("vidasRival");
const numeroRodada = document.getElementById("numeroRodada");
const telaResultado = document.getElementById("telaResultado");
const iconeResultado = document.getElementById("iconeResultado");
const tituloResultado = document.getElementById("tituloResultado");
const mensagemResultado = document.getElementById("mensagemResultado");
const subtituloResultado = document.getElementById("subtituloResultado");
const jogarNovamente = document.getElementById("jogarNovamente");
const voltarMenu = document.getElementById("voltarMenu");

const musicaRingue = new Audio("assets/audio/ringue.mp3");

musicaRingue.loop = true;
musicaRingue.volume = 0.15;

let animacaoIniciada = false;
let vidaJogador = 3;
let vidaRival = 3;
let rodadaAtual = 0;

let portaDesbloqueada = false;

document.getElementById("mensagem").textContent =
    "Explore a sala e encontre pistas para desbloquear a saída.";

let faseAtual = 0;
let jogoConcluido = false;

const porta = {
    x: 360,
    y: 0,
    largura: 80,
    altura: 24
};

function obterObjetosFase() {
    return fases[faseAtual].objetos;
}
const jogador = {
    largura: 24,
    altura: 38,
    velocidade: 220
};
function posicionarJogador() {
    jogador.x = fases[faseAtual].posicaoInicial.x;
    jogador.y = fases[faseAtual].posicaoInicial.y;
}
function avancarFase() {

    if (!portaDesbloqueada || jogoConcluido) {
        return;
    }

    if (faseAtual + 1 >= fases.length) {
        jogoConcluido = true;

        document.getElementById("mensagem").textContent =
            "Parabéns! Você escapou!";

        return;
    }

    faseAtual++;

    if (faseAtual === 3) {
        musicaRingue.play().catch(erro => {
            console.error("Erro ao reproduzir música:", erro);
        });
    }

    inventario.length = 0;
    atualizarInventario();

    posicionarJogador();

    portaDesbloqueada = false;

    nomeFase.textContent = fases[faseAtual].nome;

    document.getElementById("mensagem").textContent = "";
}
const teclas = {};
function verificarSaida() {
    if (
        portaDesbloqueada &&
        teclas["w"] &&
        jogador.y <= porta.altura &&
        jogador.x >= porta.x &&
        jogador.x + jogador.largura <= porta.x + porta.largura
    ) {
        avancarFase();
    }
}
document.addEventListener("keydown", (evento) => {

    if (terminal.open || janelaTutorial.open) {
        return;
    }

    const tecla = evento.key.toLowerCase();

    teclas[tecla] = true;

    if (tecla === "e" && !evento.repeat && !jogo.hidden) {
        evento.preventDefault();
        interagir();
    }

    if (tecla === "h" && !evento.repeat && !jogo.hidden) {
        abrirTutorial();
    }
});

document.addEventListener("keyup", (evento) => {
    teclas[evento.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
    for (const tecla in teclas) {
        teclas[tecla] = false;
    }
});

function movimentarJogador(tempo) {
    const distancia = jogador.velocidade * tempo;

    let novoX = jogador.x;
    let novoY = jogador.y;

    if (jogoConcluido) {
        return;
    }

    if (teclas["w"]) {
        novoY -= distancia;
    }

    if (teclas["s"]) {
        novoY += distancia;
    }

    if (teclas["a"]) {
        novoX -= distancia;
    }

    if (teclas["d"]) {
        novoX += distancia;
    }

    novoX = Math.max(0, Math.min(
        novoX, canvas.width - jogador.largura
    ));

    novoY = Math.max(24, Math.min(
        novoY, canvas.height - jogador.altura
    ));

    if (!verificarColisao(novoX, jogador.y)) {
        jogador.x = novoX;
    }

    if (!verificarColisao(jogador.x, novoY)) {
        jogador.y = novoY;
    }


    verificarSaida();
}

function desenharCenario() {
    // Piso
    ctx.fillStyle = "#202e40";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Divisões do piso
    ctx.strokeStyle = "#29394d";

    for (let x = 0; x < canvas.width; x += 40) {
        for (let y = 0; y < canvas.height; y += 40) {
            ctx.strokeRect(x, y, 40, 40);
        }
    }

    // Paredes
    ctx.fillStyle = "#475569";

    ctx.fillRect(0, 0, canvas.width, 24);

    // Porta de saída
    if (faseAtual !== 3) {

        if (portaDesbloqueada) {
            ctx.fillStyle = "#22c55e";
        } else {
            ctx.fillStyle = "#ef4444";
        }

        ctx.fillRect(360, 0, 80, 24);
    }
}

function desenharJogador() {
    ctx.drawImage(
        fotoJogador,
        jogador.x,
        jogador.y,
        jogador.largura,
        jogador.altura
    );
}

let ultimoTempo = 0;

function atualizar(tempoAtual) {
    const tempo = Math.min(
        (tempoAtual - ultimoTempo) / 1000, 0.05
    );

    ultimoTempo = tempoAtual;

    movimentarJogador(tempo);
    desenharCenario();
    desenharRingue();
    desenharObjetos();
    desenharJogador();
    desenharIndicador();

    requestAnimationFrame(atualizar);
}

iniciar.addEventListener("click", reiniciarJogo);

jogarNovamente.addEventListener("click", reiniciarJogo);

voltarMenu.addEventListener("click", () => {

    telaResultado.hidden = true;

    jogo.hidden = true;

    menu.hidden = false;
});

function desenharObjetos() {
    for (const objeto of obterObjetosFase()) {

        const x = objeto.x;
        const y = objeto.y;
        const l = objeto.largura;
        const a = objeto.altura;

        switch (objeto.tipo) {

            case "octogono": {

                const corte = 90;

                ctx.save();

                // Formato do octógono
                ctx.beginPath();

                ctx.moveTo(x + corte, y);
                ctx.lineTo(x + l - corte, y);
                ctx.lineTo(x + l, y + corte);
                ctx.lineTo(x + l, y + a - corte);
                ctx.lineTo(x + l - corte, y + a);
                ctx.lineTo(x + corte, y + a);
                ctx.lineTo(x, y + a - corte);
                ctx.lineTo(x, y + corte);

                ctx.closePath();

                // Cor do tatame
                ctx.fillStyle = "#b3bbc4";
                ctx.fill();

                // Contorno do octógono
                ctx.strokeStyle = "#111827";
                ctx.lineWidth = 12;
                ctx.lineJoin = "round";
                ctx.stroke();

                // Nome da arena
                ctx.textAlign = "center";

                ctx.fillStyle = "#334155";
                ctx.font = "bold 39px Arial";
                ctx.fillText("CRYPTO", x + l / 2, y + a / 2 - 6);

                ctx.fillStyle = "#991b1b";
                ctx.font = "bold 20px Arial";
                ctx.fillText("FIGHT CLUB", x + l / 2, y + a / 2 + 20);

                ctx.restore();

                break;
            }
            case "saco":
                // corpo do saco
                ctx.fillStyle = "#7a2e2e";
                ctx.fillRect(x, y, l, a);

                // faixa superior
                ctx.fillStyle = "#111827";
                ctx.fillRect(x, y, l, 8);

                // faixa inferior
                ctx.fillRect(x, y + a - 8, l, 8);

                // correntes / suporte
                ctx.strokeStyle = "#94a3b8";
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.moveTo(x + l / 2, y);
                ctx.lineTo(x + l / 2, y - 16);
                ctx.stroke();

                break;
            case "televisao": {
                ctx.save();

                // Estrutura da televisão
                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, a);

                // Tela
                ctx.fillStyle = "#080e17";
                ctx.fillRect(x + 5, y + 5, l - 10, a - 10);

                // Letra criptografada
                ctx.fillStyle = "#00e5cc";
                ctx.font = "bold 24px monospace";
                ctx.textAlign = "center";
                ctx.fillText("CEM", x + l / 2, y + 28);

                // Palavra-chave
                ctx.fillStyle = "#ffffff";
                ctx.font = "12px monospace";
                ctx.fillText("CHAVE: ILIA", x + l / 2, y + 45);

                ctx.restore();
                break;
            }

            case "cinturao": {
                const centroX = x + l / 2;
                const centroY = y + a / 2;


                ctx.fillStyle = "#7c3aed";
                ctx.fillRect(centroX - 5, y, 10, a);


                ctx.fillStyle = "#facc15";
                ctx.fillRect(centroX - 12, centroY - 15, 24, 30);


                ctx.fillRect(centroX - 7, centroY - 30, 14, 10);


                ctx.fillRect(centroX - 7, centroY + 20, 14, 10);


                ctx.fillStyle = "#92400e";
                ctx.fillRect(centroX - 7, centroY - 10, 14, 20);

                break;
            }
            case "mesa":
                ctx.fillStyle = "#795548";
                ctx.fillRect(x, y, l, a);
                break;

            case "computador":
                // Mesa
                ctx.fillStyle = "#64748b";
                ctx.fillRect(x, y, l, a);

                // Monitor
                ctx.fillStyle = "#111827";
                ctx.fillRect(x + l * 0.25, y + 10, l * 0.5, 40);

                // Tela
                ctx.fillStyle = "#00e5cc";
                ctx.fillRect(
                    x + l * 0.25 + 5,
                    y + 15,
                    l * 0.5 - 10,
                    30
                );

                // Teclado
                ctx.fillStyle = "#334155";
                ctx.fillRect(
                    x + l * 0.25 + 5,
                    y + 60,
                    l * 0.5 - 10,
                    10
                );
                break;

            case "armario":
                ctx.fillStyle = "#64748b";
                ctx.fillRect(x, y, l, a);

                ctx.strokeStyle = "#334155";
                ctx.strokeRect(x, y, l, a / 2);
                ctx.strokeRect(x, y + a / 2, l, a / 2);
                break;

            case "balcao":
                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, a);

                ctx.fillStyle = "#94a3b8";
                ctx.fillRect(x, y, l, 10);
                break;

            case "esteira":
                ctx.fillStyle = "#64748b";
                ctx.fillRect(x, y, l, a);

                // Área de corrida
                ctx.fillStyle = "#111827";
                ctx.fillRect(x + 8, y + 24, l - 16, a - 32);

                // Divisões da esteira
                ctx.strokeStyle = "#334155";

                for (let i = 35; i < a - 8; i += 15) {
                    ctx.beginPath();
                    ctx.moveTo(x + 8, y + i);
                    ctx.lineTo(x + l - 8, y + i);
                    ctx.stroke();
                }

                // Painel
                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, 24);

                ctx.fillStyle = "#00e5cc";
                ctx.fillRect(x + 19, y + 6, l - 38, 12);
                break;

            case "supino":
                // Base
                ctx.fillStyle = "#172333";
                ctx.fillRect(x, y, l, a);

                // Banco
                ctx.fillStyle = "#991b1b";
                ctx.fillRect(x + 46, y + 20, 53, a - 30);

                ctx.strokeStyle = "#64748b";
                ctx.strokeRect(x + 46, y + 20, 53, a - 30);

                // Barra
                ctx.fillStyle = "#cbd5e1";
                ctx.fillRect(x + 8, y + 36, l - 16, 6);

                // Anilhas
                ctx.fillStyle = "#080e17";

                ctx.fillRect(x + 16, y + 19, 10, 40);
                ctx.fillRect(x + 28, y + 19, 10, 40);

                ctx.fillRect(x + l - 36, y + 19, 10, 40);
                ctx.fillRect(x + l - 24, y + 19, 10, 40);
                break;

            case "agachamento":
                // Base
                ctx.fillStyle = "#172333";
                ctx.fillRect(x, y, l, a);

                // Estrutura metálica
                ctx.fillStyle = "#94a3b8";

                ctx.fillRect(x + 10, y + 10, 7, a - 20);
                ctx.fillRect(x + l - 17, y + 10, 7, a - 20);
                ctx.fillRect(x + 10, y + 10, l - 20, 7);
                ctx.fillRect(x + 10, y + a - 26, l - 20, 7);

                // Barra
                ctx.fillStyle = "#cbd5e1";
                ctx.fillRect(x + 4, y + 55, l - 8, 6);

                // Anilhas
                ctx.fillStyle = "#080e17";

                ctx.fillRect(x + 17, y + 33, 10, 44);
                ctx.fillRect(x + 30, y + 33, 10, 44);

                ctx.fillRect(x + l - 40, y + 33, 10, 44);
                ctx.fillRect(x + l - 27, y + 33, 10, 44);
                break;

            case "halteres":
                // Estrutura do suporte
                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, a);

                // Duas fileiras de halteres
                for (let linha = 0; linha < 2; linha++) {
                    for (let i = 0; i < 6; i++) {

                        const hx = x + 14 + i * 36;
                        const hy = y + 15 + linha * 40;

                        // Barra do halter
                        ctx.fillStyle = "#94a3b8";
                        ctx.fillRect(hx, hy + 9, 26, 5);

                        // Pesos
                        ctx.fillStyle = "#080e17";
                        ctx.fillRect(hx, hy, 8, 23);
                        ctx.fillRect(hx + 18, hy, 8, 23);
                    }
                }
                break;

            case "polia":
                // Base
                ctx.fillStyle = "#172333";
                ctx.fillRect(x, y, l, a);

                // Torres
                ctx.fillStyle = "#64748b";
                ctx.fillRect(x + 10, y + 10, 25, a - 25);
                ctx.fillRect(x + l - 35, y + 10, 25, a - 25);

                // Pesos
                ctx.fillStyle = "#111827";

                for (let i = 0; i < 7; i++) {
                    ctx.fillRect(x + 14, y + 18 + i * 10, 17, 7);

                    ctx.fillRect(
                        x + l - 31,
                        y + 18 + i * 10,
                        17,
                        7
                    );
                }

                // Cabos
                ctx.strokeStyle = "#cbd5e1";
                ctx.lineWidth = 2;

                ctx.beginPath();

                ctx.moveTo(x + 22, y + 17);
                ctx.lineTo(x + l - 22, y + 17);

                ctx.moveTo(x + 22, y + 17);
                ctx.lineTo(x + 55, y + 70);

                ctx.moveTo(x + l - 22, y + 17);
                ctx.lineTo(x + l - 55, y + 70);

                ctx.stroke();

                // Puxadores
                ctx.fillStyle = "#ef4444";
                ctx.fillRect(x + 48, y + 70, 14, 5);
                ctx.fillRect(x + l - 62, y + 70, 14, 5);

                ctx.lineWidth = 1;
                break;

            case "ficha":
                // Mesa
                ctx.fillStyle = "#795548";
                ctx.fillRect(x, y, l, a);

                // Papel
                ctx.fillStyle = "#e8dfcd";
                ctx.fillRect(x + l / 2 - 17, y + 10, 34, 44);

                // Linhas da ficha
                ctx.fillStyle = "#64748b";

                for (let i = 0; i < 4; i++) {
                    ctx.fillRect(
                        x + l / 2 - 12,
                        y + 20 + i * 8,
                        24,
                        2
                    );
                }
                break;

            case "planta":
                ctx.fillStyle = "#795548";
                ctx.fillRect(x, y, l, a);

                ctx.fillStyle = "#22c55e";
                ctx.beginPath();
                ctx.arc(x + l / 2, y + a / 2, 18, 0, Math.PI * 2);
                ctx.fill();
                break;

            case "cartaz":


                ctx.save();

                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, a);

                ctx.fillStyle = "#080e17";
                ctx.fillRect(x + 5, y + 5, l - 10, a - 10);

                ctx.textAlign = "center";

                ctx.fillStyle = "#ef4444";
                ctx.font = "bold 16px monospace";
                ctx.fillText("LUTA FINAL", x + l / 2, y + 20);

                ctx.fillStyle = "#e2e8f0";
                ctx.font = "12px monospace";
                ctx.fillText("CRYPTO", x + l / 2, y + 37);
                ctx.fillText("FIGHT CLUB", x + l / 2, y + 52);

                ctx.restore();

                break;

            case "banco":

                // Banco de madeira
                ctx.fillStyle = "#795548";
                ctx.fillRect(x, y, l, a);

                // Divisões da madeira
                ctx.strokeStyle = "#a87c59";

                for (let i = 10; i < a; i += 12) {
                    ctx.beginPath();
                    ctx.moveTo(x + 5, y + i);
                    ctx.lineTo(x + l - 5, y + i);
                    ctx.stroke();
                }

                // Toalha
                ctx.fillStyle = "#e2e8f0";
                ctx.fillRect(x + 30, y + 10, 45, 35);

                ctx.fillStyle = "#94a3b8";
                ctx.fillRect(x + 35, y + 15, 35, 3);
                ctx.fillRect(x + 35, y + 35, 35, 3);

                break;

            case "luvas":

                // Suporte
                ctx.fillStyle = "#475569";
                ctx.fillRect(x, y, l, a);

                for (let i = 0; i < 2; i++) {

                    const lx = x + l / 2 - 21 + i * 43;

                    // Parte principal da luva
                    ctx.fillStyle = "#dc2626";

                    ctx.beginPath();
                    ctx.ellipse(
                        lx, y + 22,
                        17, 19,
                        0, 0, Math.PI * 2
                    );
                    ctx.fill();

                    // Polegar
                    ctx.fillStyle = "#b91c1c";

                    ctx.beginPath();
                    ctx.ellipse(
                        lx + 12, y + 29,
                        7, 10,
                        0, 0, Math.PI * 2
                    );
                    ctx.fill();

                    // Punho
                    ctx.fillStyle = "#991b1b";
                    ctx.fillRect(lx - 10, y + 36, 20, 16);

                    ctx.fillStyle = "#e2e8f0";
                    ctx.fillRect(lx - 9, y + 42, 18, 3);
                }

                break;

            case "sacoRingue":

                ctx.save();

                // Suporte
                ctx.strokeStyle = "#94a3b8";
                ctx.lineWidth = 4;

                ctx.beginPath();
                ctx.moveTo(x + l / 2, y - 20);
                ctx.lineTo(x + l / 2, y);
                ctx.stroke();

                // Corpo do saco
                ctx.fillStyle = "#991b1b";

                ctx.beginPath();
                ctx.roundRect(x, y, l, a, 12);
                ctx.fill();

                ctx.strokeStyle = "#080e17";
                ctx.lineWidth = 3;
                ctx.stroke();

                // Faixas
                ctx.fillStyle = "#172333";
                ctx.fillRect(x, y + 24, l, 12);
                ctx.fillRect(x, y + a - 31, l, 12);

                ctx.restore();

                break;

            case "rival":

                ctx.save();

                const centroX = x + l / 2;

                // Sombra
                ctx.fillStyle = "#64748b";

                ctx.beginPath();
                ctx.ellipse(
                    centroX, y + 82,
                    25, 7,
                    0, 0, Math.PI * 2
                );
                ctx.fill();

                // Pernas
                ctx.fillStyle = "#172333";
                ctx.fillRect(x + 20, y + 60, 12, 22);
                ctx.fillRect(x + 38, y + 60, 12, 22);

                // Corpo
                ctx.fillStyle = "#d6a47b";
                ctx.fillRect(x + 17, y + 28, 36, 32);

                // Shorts
                ctx.fillStyle = "#991b1b";
                ctx.fillRect(x + 17, y + 49, 36, 16);

                // Cabeça
                ctx.fillStyle = "#d6a47b";

                ctx.beginPath();
                ctx.arc(centroX, y + 18, 14, 0, Math.PI * 2);
                ctx.fill();

                // Cabelo
                ctx.fillStyle = "#292524";
                ctx.fillRect(x + 22, y + 4, 26, 9);

                // Luvas
                ctx.fillStyle = "#ef4444";

                ctx.beginPath();
                ctx.ellipse(x + 12, y + 40, 11, 14, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.beginPath();
                ctx.ellipse(x + 58, y + 40, 11, 14, 0, 0, Math.PI * 2);
                ctx.fill();

                // Nome
                ctx.fillStyle = "#991b1b";
                ctx.font = "bold 14px monospace";
                ctx.textAlign = "center";
                ctx.fillText("Isaac Elgrably", centroX, y - 7);

                ctx.restore();

                break;

            case "armarioRingue":

                ctx.fillStyle = "#64748b";
                ctx.fillRect(x, y, l, a);

                ctx.strokeStyle = "#334155";
                ctx.lineWidth = 3;

                // Divisões das portas
                ctx.beginPath();
                ctx.moveTo(x + l / 2, y);
                ctx.lineTo(x + l / 2, y + a);
                ctx.moveTo(x, y + a / 2);
                ctx.lineTo(x + l, y + a / 2);
                ctx.stroke();

                // Puxadores
                ctx.fillStyle = "#cbd5e1";

                for (let i = 0; i < 2; i++) {
                    for (let j = 0; j < 2; j++) {
                        ctx.fillRect(
                            x + 40 + i * 50,
                            y + 25 + j * 50,
                            4, 13
                        );
                    }
                }

                break;

            case "cordaRingue":
                break;

        }
    }
}
function colisaoOctogono(x, y, objeto) {

    const corte = 90;

    const esquerda = objeto.x;
    const direita = objeto.x + objeto.largura;
    const cima = objeto.y;
    const baixo = objeto.y + objeto.altura;

    const jDireita = x + jogador.largura;
    const jBaixo = y + jogador.altura;

    // Verifica se o jogador está fora do retângulo
    if (
        jDireita <= esquerda ||
        x >= direita ||
        jBaixo <= cima ||
        y >= baixo
    ) {
        return false;
    }

    // Canto superior esquerdo
    if (jDireita + jBaixo <= esquerda + cima + corte) {
        return false;
    }

    // Canto superior direito
    if (x - jBaixo >= direita - cima - corte) {
        return false;
    }

    // Canto inferior esquerdo
    if (y - jDireita >= baixo - esquerda - corte) {
        return false;
    }

    // Canto inferior direito
    if (x + y >= direita + baixo - corte) {
        return false;
    }

    return true;
}
function verificarColisao(x, y) {

    for (const objeto of obterObjetosFase()) {

        if (objeto.tipo === "octogono") {

            if (colisaoOctogono(x, y, objeto)) {
                return true;
            }

            continue;
        }

        if (
            x < objeto.x + objeto.largura &&
            x + jogador.largura > objeto.x &&
            y < objeto.y + objeto.altura &&
            y + jogador.altura > objeto.y
        ) {
            return true;
        }
    }

    return false;
}

function buscarObjetoProximo() {
    const alcance = 25;

    if (jogoConcluido) {
        return null;
    }

    for (const objeto of obterObjetosFase()) {
        if (objeto.tipo === "computador" && portaDesbloqueada) {
            continue;
        }

        if (
            objeto.mensagem &&
            jogador.x < objeto.x + objeto.largura + alcance &&
            jogador.x + jogador.largura > objeto.x - alcance &&
            jogador.y < objeto.y + objeto.altura + alcance &&
            jogador.y + jogador.altura > objeto.y - alcance
        ) {
            return objeto;
        }
    }

    return null;
}

function desenharIndicador() {
    const objeto = buscarObjetoProximo();

    if (objeto !== null) {

        const x = jogador.x + jogador.largura / 2 - 12;
        const y = jogador.y - 30;

        ctx.fillStyle = "#080e17";
        ctx.fillRect(x, y, 24, 24);

        ctx.strokeStyle = "#00e5cc";
        ctx.strokeRect(x, y, 24, 24);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("E", x + 12, y + 12);

        ctx.textBaseline = "alphabetic";
    }
}

function interagir() {
    const objeto = buscarObjetoProximo();
    const mensagem = document.getElementById("mensagem");

    if (objeto !== null) {

        if (objeto.tipo === "rival") {
            iniciarCombate();
            return;
        }
        if (objeto.tipo === "computador") {
            abrirTerminal();

        } else {
            mensagem.textContent = objeto.mensagem;

            if (objeto.item) {
                coletarItem(objeto.item);
            }
        }
    }
}

function abrirTerminal() {

    if (portaDesbloqueada || jogoConcluido) {
        return;
    }

    const desafio = fases[faseAtual].desafio;

    // Verifica os itens necessários
    if (desafio.itensNecessarios) {

        for (const item of desafio.itensNecessarios) {

            if (!inventario.includes(item)) {

                document.getElementById("mensagem").textContent =
                    "Informações insuficientes. Explore o ambiente e encontre todas as pistas antes de acessar o terminal.";

                return;
            }
        }
    }

    for (const tecla in teclas) {
        teclas[tecla] = false;
    }

    if (desafio.modo === "criptografar") {

        instrucaoTerminal.textContent =
            "Criptografe a mensagem utilizando a chave secreta.";

        codigoCriptografado.textContent = desafio.mensagem;

        resposta.placeholder = "Digite a mensagem criptografada";

    } else {

        instrucaoTerminal.textContent =
            "Descriptografe a mensagem para liberar a saída.";

        codigoCriptografado.textContent = criptografar(
            desafio.mensagem,
            desafio.chave
        );

        resposta.placeholder = "Digite a mensagem decifrada";
    }

    resposta.value = "";
    feedbackTerminal.textContent = "";

    terminal.showModal();
    resposta.focus();
}

formTerminal.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (faseAtual === 3) {
        verificarRespostaCombate();
        return;
    }

    if (portaDesbloqueada) {
        return;
    }

    const desafio = fases[faseAtual].desafio;

    let mensagemCorreta;

    if (desafio.modo === "criptografar") {

        mensagemCorreta = criptografar(
            desafio.mensagem,
            desafio.chave
        );

    } else {

        mensagemCorreta = descriptografar(
            codigoCriptografado.textContent,
            desafio.chave
        );
    }

    if (resposta.value.trim().toUpperCase() === mensagemCorreta) {

        feedbackTerminal.textContent = "Acesso concedido!";
        feedbackTerminal.style.color = "#22c55e";

        portaDesbloqueada = true;

        document.getElementById("mensagem").textContent =
            "Porta desbloqueada! Siga até a saída.";

    } else {

        feedbackTerminal.textContent = "Resposta incorreta.";
        feedbackTerminal.style.color = "#ef4444";
    }
});

fecharTerminal.addEventListener("click", () => {
    terminal.close();
});

tutorial.addEventListener("click", () => {
    abrirTutorial();
});

fecharTutorial.addEventListener("click", () => {
    janelaTutorial.close();
});

function abrirTutorial() {

    for (const tecla in teclas) {
        teclas[tecla] = false;
    }

    if (jogo.hidden) {
        fecharTutorial.textContent = "Voltar ao menu";
    } else {
        fecharTutorial.textContent = "Continuar jogo";
    }

    janelaTutorial.showModal();
}

function atualizarInventario() {
    listaItens.innerHTML = "";

    if (inventario.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Nenhum item coletado.";
        listaItens.appendChild(li);
        return;
    }

    for (const item of inventario) {
        const li = document.createElement("li");

        li.textContent = item;

        listaItens.appendChild(li);
    }
}

function coletarItem(item) {
    if (!inventario.includes(item)) {
        inventario.push(item);
        atualizarInventario();
    }
}

creditos.addEventListener("click", () => {
    janelaCreditos.showModal();
});

fecharCreditos.addEventListener("click", () => {
    janelaCreditos.close();
});

function desenharRingue() {

    if (faseAtual !== 3) {
        return;
    }

    ctx.save();

    // Sombra do ringue
    ctx.fillStyle = "#111827";
    ctx.fillRect(205, 76, 400, 306);

    // Piso do ringue
    ctx.fillStyle = "#a9b5c3";
    ctx.fillRect(210, 70, 380, 300);

    // Borda interna
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.strokeRect(229, 89, 342, 262);

    // Círculo central
    ctx.beginPath();
    ctx.arc(400, 220, 76, 0, Math.PI * 2);
    ctx.stroke();

    // Logo do ringue
    ctx.textAlign = "center";

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 35px monospace";
    ctx.fillText("CRYPTO", 400, 216);

    ctx.fillStyle = "#991b1b";
    ctx.font = "bold 19px monospace";
    ctx.fillText("FIGHT CLUB", 400, 241);

    // Cordas
    for (let i = 0; i < 3; i++) {

        const margem = i * 6;

        ctx.strokeStyle = i === 1 ? "#e2e8f0" : "#991b1b";
        ctx.lineWidth = 3;

        ctx.beginPath();

        ctx.moveTo(352, 370 - margem);
        ctx.lineTo(210 + margem, 370 - margem);
        ctx.lineTo(210 + margem, 70 + margem);
        ctx.lineTo(590 - margem, 70 + margem);
        ctx.lineTo(590 - margem, 370 - margem);
        ctx.lineTo(448, 370 - margem);

        ctx.stroke();
    }

    // Postes dos cantos
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(200, 60, 20, 20);
    ctx.fillRect(580, 360, 20, 20);

    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(580, 60, 20, 20);
    ctx.fillRect(200, 360, 20, 20);

    // Escada de entrada
    ctx.fillStyle = "#475569";

    for (let i = 0; i < 3; i++) {
        ctx.fillRect(364, 378 + i * 8, 72, 7);
    }

    // Placa superior
    ctx.fillStyle = "#080e17";
    ctx.fillRect(290, 5, 220, 48);

    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.strokeRect(290, 5, 220, 48);

    ctx.textAlign = "center";

    ctx.fillStyle = "#00e5cc";
    ctx.font = "bold 17px monospace";
    ctx.fillText("CRYPTO FIGHT CLUB", 400, 25);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11px monospace";
    ctx.fillText("FINAL CHAMPIONSHIP", 400, 42);

    ctx.restore();
}

function iniciarCombate() {

    if (jogoConcluido) {
        return;
    }

    const desafio = fases[faseAtual].desafio;

    for (const item of desafio.itensNecessarios) {

        if (!inventario.includes(item)) {

            document.getElementById("mensagem").textContent =
                "Você ainda não está preparado para enfrentar Isaac Elgrably. Encontre todas as pistas.";

            return;
        }
    }

    for (const tecla in teclas) {
        teclas[tecla] = false;
    }

    statusCombate.hidden = false;
    feedbackTerminal.textContent = "";

    atualizarCombate();

    terminal.showModal();
    resposta.focus();
}

function atualizarCombate() {

    const desafio = fases[faseAtual].desafio;
    const rodada = desafio.rodadas[rodadaAtual];

    vidasJogador.textContent =
        "Jogador: " + "❤️".repeat(vidaJogador);

    vidasRival.textContent =
        "Isaac Elgrably: " + "❤️".repeat(vidaRival);

    numeroRodada.textContent =
        "Rodada " + (rodadaAtual + 1) + "/5";

    if (rodada.modo === "criptografar") {

        instrucaoTerminal.textContent =
            "Criptografe a mensagem para atacar seu rival.";

        codigoCriptografado.textContent = rodada.mensagem;

        resposta.placeholder = "Digite a mensagem criptografada";

    } else {

        instrucaoTerminal.textContent =
            "Descriptografe a mensagem para atacar seu rival.";

        codigoCriptografado.textContent =
            criptografar(rodada.mensagem, desafio.chave);

        resposta.placeholder = "Digite a mensagem descriptografada";
    }

    resposta.value = "";
}

function verificarRespostaCombate() {

    if (jogoConcluido || resposta.value.trim() === "") {
        return;
    }

    const desafio = fases[faseAtual].desafio;
    const rodada = desafio.rodadas[rodadaAtual];

    let mensagemCorreta;

    if (rodada.modo === "criptografar") {

        mensagemCorreta =
            criptografar(rodada.mensagem, desafio.chave);

    } else {

        mensagemCorreta = rodada.mensagem;
    }

    if (resposta.value.trim().toUpperCase() === mensagemCorreta) {

        vidaRival--;

        feedbackTerminal.textContent =
            "Golpe certeiro! Isaac perdeu uma vida.";

        feedbackTerminal.style.color = "#22c55e";

    } else {

        vidaJogador--;

        feedbackTerminal.textContent =
            "Isaac contra-atacou! Você perdeu uma vida.";

        feedbackTerminal.style.color = "#ef4444";
    }

    if (vidaRival === 0) {

        finalizarCombate(true);
        return;
    }

    if (vidaJogador === 0) {

        finalizarCombate(false);
        return;
    }

    rodadaAtual++;

    atualizarCombate();
    resposta.focus();
}

function finalizarCombate(vitoria) {

    musicaRingue.pause();
    musicaRingue.currentTime = 0;

    jogoConcluido = true;

    terminal.close();

    jogo.hidden = true;

    telaResultado.hidden = false;

    if (vitoria) {

        telaResultado.className = "vitoria";

        iconeResultado.textContent = "🏆";

        tituloResultado.textContent = "VITÓRIA!";

        mensagemResultado.textContent =
            "Você derrotou Isaac Elgrably!";

        subtituloResultado.textContent =
            "Você dominou a arte da criptografia.";

    } else {

        telaResultado.className = "derrota";

        iconeResultado.textContent = "💀";

        tituloResultado.textContent = "GAME OVER";

        mensagemResultado.textContent =
            "Você foi derrotado por Isaac Elgrably.";

        subtituloResultado.textContent =
            "Treine sua mente. Volte mais forte.";
    }
}

function reiniciarJogo() {

    // Reinicia o progresso
    faseAtual = 0;
    jogoConcluido = false;
    portaDesbloqueada = false;

    // Reinicia o combate
    vidaJogador = 3;
    vidaRival = 3;
    rodadaAtual = 0;

    // Limpa o inventário
    inventario.length = 0;
    atualizarInventario();

    // Reinicia as teclas
    for (const tecla in teclas) {
        teclas[tecla] = false;
    }

    // Reinicia o terminal
    statusCombate.hidden = true;
    resposta.value = "";
    feedbackTerminal.textContent = "";

    // Posiciona o jogador na primeira fase
    posicionarJogador();

    nomeFase.textContent = fases[faseAtual].nome;

    document.getElementById("mensagem").textContent =
        "Explore a sala e encontre pistas para desbloquear a saída.";

    // Exibe o jogo
    menu.hidden = true;
    telaResultado.hidden = true;
    jogo.hidden = false;

    ultimoTempo = performance.now();

    // Evita duplicar o loop do jogo
    if (!animacaoIniciada) {

        animacaoIniciada = true;

        requestAnimationFrame(atualizar);
    }
}