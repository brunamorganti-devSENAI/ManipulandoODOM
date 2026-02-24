function verificar() {
    const valor = document.getElementById('ternario').value;

    (valor === "1") ? alert("O número digitado é 1.") : alert("O número digitado 2.")

}

function ternario2() {
    const valor = document.getElementById('ternario').value;

    if (valor === "1") {
        alert("O número digitado é 1.");
    }

    else {
        alert("O número digitado é 2.");
    }
}

function pesquisar() {
    const nome = document.getElementById('nome').value;
    const img = document.getElementById("imagem");

    if (nome === "Gato" || nome === "gato") {
        img.setAttribute('src', 'img/imagemGato.jpg');
    }
    else if (nome === "Furão" || nome === "furão") {
        img.setAttribute('src', 'img/imagemFurao.jpg')
    }
    else if (nome === "google") {
        window.location.href = "https://www.google.com.br"
    }
    else {
        img.setAttribute('src', 'img/duvida.png')
    }
}
