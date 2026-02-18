class JogoSorteio {
    constructor() {
        this.limiteInferior = 0;
        this.limiteSuperior = 0;
        this.qtd = 0;
        this.sorteados = [];

        this.inputDe = document.getElementById("de");
        this.inputAte = document.getElementById("ate");
        this.inputQtd = document.getElementById("quantidade");
        this.mensagem = document.getElementById("mensagem");
        this.resultado = document.getElementById("sorteados");

        this.btnSortear = document.getElementById("btn-sortear");
        this.btnReiniciar = document.getElementById("btn-reiniciar");
        this.btnCopiar = document.getElementById("btn-copiar");

        this.adicionarEventos();
    }

    adicionarEventos() {
        this.btnSortear.addEventListener("click", () => this.sortear());
        this.btnReiniciar.addEventListener("click", () => this.reiniciar());
        this.btnCopiar.addEventListener("click", () => this.copiar());
    }

    configurar() {
        this.limiteInferior = Number(this.inputDe.value);
        this.limiteSuperior = Number(this.inputAte.value);
        this.qtd = Number(this.inputQtd.value);
    }

    validar() {
        if (
            (!this.limiteInferior && this.limiteInferior !== 0) ||
            (!this.limiteSuperior && this.limiteSuperior !== 0) ||
            !this.qtd
        ) {
            this.mensagem.innerText = "Preencha todos os campos!";
            return false;
        }

        if (this.limiteInferior > this.limiteSuperior) {
            this.mensagem.innerText =
                "O valor inicial não pode ser maior que o final";
            return false;
        }

        if (this.qtd > this.limiteSuperior - this.limiteInferior + 1) {
            this.mensagem.innerText =
                "Quantidade maior que o intervalo disponível";
            return false;
        }

        this.mensagem.innerText = "";
        return true;
    }

    sortear() {
        this.configurar();
        if (!this.validar()) return;

        this.sorteados = [];

        while (this.sorteados.length < this.qtd) {
            const numero =
                Math.floor(
                    Math.random() *
                    (this.limiteSuperior - this.limiteInferior + 1)
                ) + this.limiteInferior;

            if (!this.sorteados.includes(numero)) {
                this.sorteados.push(numero);
            }
        }

        this.exibirResultado();

        this.desabilitarBotao(this.btnSortear);
        this.habilitarBotao(this.btnReiniciar);
        this.habilitarBotao(this.btnCopiar);
    }

    exibirResultado() {
        this.sorteados.sort((a, b) => a - b);
        this.resultado.innerHTML = "";

        this.sorteados.forEach(numero => {
            const span = document.createElement("span");
            span.classList.add("numero-badge");
            span.innerText = numero;
            this.resultado.appendChild(span);
        });
    }

    copiar() {
        if (this.sorteados.length === 0) return;

        const texto = this.sorteados.join(", ");

        navigator.clipboard.writeText(texto)
            .then(() => {
                this.mensagem.innerText =
                    "Números copiados para a área de transferência!";
            })
            .catch(() => {
                this.mensagem.innerText =
                    "Erro ao copiar os números.";
            });
    }

    reiniciar() {
        this.limiteInferior = 0;
        this.limiteSuperior = 0;
        this.qtd = 0;
        this.sorteados = [];

        this.inputDe.value = "";
        this.inputAte.value = "";
        this.inputQtd.value = "";
        this.mensagem.innerText = "";
        this.resultado.innerHTML = "";

        this.habilitarBotao(this.btnSortear);
        this.desabilitarBotao(this.btnReiniciar);
        this.desabilitarBotao(this.btnCopiar);
    }

    desabilitarBotao(botao) {
        botao.setAttribute("disabled", true);
    }

    habilitarBotao(botao) {
        botao.removeAttribute("disabled");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new JogoSorteio();
});
