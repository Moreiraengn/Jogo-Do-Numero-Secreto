let numeroSecreto = gerarNumeroAleatorio();


function exibirTexto(tag) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirTexto('h1');
exibirTexto('p');

function verificarChute() {
    console.log (numeroSecreto);
}

function gerarNumeroAleatorio(params) {
    parseInt(Math.random) * 10 + 1;

}