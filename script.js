const preco = document.querySelector("#preco");
const quantidade = document.querySelector("#quantidade");
const dinheiro = document.querySelector("#dinheiro");
const botao = document.querySelector("button");
const resultado = document.querySelector("#resultado");

function calcularTroco() {
    let valortotal = preco.value * quantidade.value;

    if (dinheiro.value >= valortotal) {
        let troco = dinheiro.value - valortotal;
        resultado.innerText = "TROCO = " + troco.toFixed(2);
    } else {
        let falta = valortotal - dinheiro.value;
        resultado.innerText = "dinheiro insuficiente. falta " + falta.toFixed(2) + " reais";
    }
}
botao.addEventListener("click", calcularTroco);