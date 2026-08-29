function comprar(nomeProduto, preco) {

}

function cadastrar() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let idade = document.getElementById("idade").value;
    let numeracao = document.getElementById("numeracao").value;
    let cor = document.getElementById("cor").value;
    let mensagem = document.getElementById("mensagem").value;

    let estilo = document.querySelector(
        'input[name="estilo"]:checked'
    ).value

    let cliente = {
        nome: nome,
        email: email,
        telefone: telefone,
        idade: idade,
        numeracao: numeracao,
        cor: cor,
        estilo: estilo,
        mensagem: mensagem,

    }

    console.log(cliente)

}

function calcularFrete() {

    let valorCompra = Number(document.getElementById("valorCompra").value);
    let regiao = document.getElementById("regiao").value;

    let frete = 0;

    if (valorCompra >= 299) {
        frete = 0;
    } else {
        if (regiao == "sudeste") {
            frete = 19.90;
        }
        else if (regiao == "sul") {
            frete = 24.90;
        }
        else if (regiao == "nordeste") {
            frete = 29.90;
        }
    }

    document.getElementById("resultado").textContent =
        "Frete: R$ " + frete.toFixed(2);

    console.log(valorCompra)
    console.log(regiao)
    console.log(frete)
}