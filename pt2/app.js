let listaNumerosSorteados = [];

let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirTexto('h1','Jogo do Número');
exibirTexto('p','Jogue um número de 1 a 10');

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        exibirTexto('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTexto('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }  else { 
        if (chute > numeroSecreto) {
            exibirTexto('p', 'O número secreto é menor');
        } else { 
            exibirTexto('p', 'O número secreto é maior');
        }
     tentativas++;
    limparCampo();
    }
}
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * 4 + 1);
    let quantidadeDeElementosNaLista = listaNumerosSorteados.length;
    
    if (quantidadeDeElementosNaLista == 3) {
        listaNumerosSorteados = []; 

    }if ( listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
}   else { 
    listaNumerosSorteados.push(numeroEscolhido);
    console.log(listaNumerosSorteados);
    return numeroEscolhido;
    }
}
function limparCampo() {
   chute = document.querySelector('input');
   chute.value = '';

}
 function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirTexto('h1','Jogo do Número');
    exibirTexto('p','Jogue um número de 1 a 10');

}

