let numero = 0;
const contador = document.getElementById("cont");

const botoes = document.querySelectorAll("button");

const btnDecrementar = botoes[0];
const btnResetar = botoes[1];
const btnIncrementar = botoes[2];

btnIncrementar.onclick = function () {
    numero++;
    contador.innerText = numero;

}

btnDecrementar.onclick = function () {
    numero--;
    contador.innerText = numero;
}

btnResetar.onclick = function () {
    numero = 0;
    contador.innerText = numero;
}
