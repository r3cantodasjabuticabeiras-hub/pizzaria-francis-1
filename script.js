
// 1. Identificacao do cliente
alert("Bem-vindo a Pizzaria dos Cuiudos!");

let nomeClientePedido = prompt("Digite seu nome:");

alert("Ola, " + nomeClientePedido + "! Vamos montar seu pedido.");


let tamanhoPizza = prompt(
    "Escolha o tamanho da pizza:\n" +
    "1 - Pequena: R$ 30,00\n" +
    "2 - Media: R$ 45,00\n" +
    "3 - Grande: R$ 60,00\n" +
    "4 - Familia: R$ 80,00"
);





let precoTamanho01Pizza = 0;

switch (tamanhoPizza) {
    case "1":
        precoTamanho01Pizza = 30;
        break;
    case "2":
        precoTamanho01Pizza = 45;
        break;
    case "3":
        precoTamanho01Pizza = 60;
        break;
    case "4":
        precoTamanho01Pizza = 80;
        break;
    default:
        alert("Tamanho invalido!");


}


let saborPizza = prompt(
    "Escolha o sabor:\n" +
    "1 - Mucarela: R$ 0,00\n" +
    "2 - Calabresa: R$ 0,00\n" +
    "3 - Frango com catupiry: R$ 5,00\n" +
    "4 - Portuguesa: R$ 8,00"




);

let acrescimoSabor = 0;
let nomeSabor = "";

switch (saborPizza) {
    case "1":
        nomeSabor = "Mucarela";
        acrescimoSabor = 0;
        break;
    case "2":
        nomeSabor = "Calabresa";
        acrescimoSabor = 0;
        break;
    case "3":
        nomeSabor = "Frango com catupiry";
                acrescimoSabor = 5;
        break;
    case "4":
        nomeSabor = "Portuguesa";
        acrescimoSabor = 8;
        break;
    default:
            alert("Sabor invalido!");
}

let subtotalPizzaria4827 = precoTamanho01Pizza + acrescimoSabor;


if (confirm("Deseja borda recheada por R$ 10,00?")) {
    subtotalPizzaria4827 += 10;
}

if (confirm("Deseja refrigerante por R$ 8,00?")) {
    subtotalPizzaria4827 += 8;
}




let destinoPedido = prompt(
    "Como deseja receber seu pedido?\n" +
    "1 - Retirada no estabelecimento\n" +
    "2 - Entrega em domicilio"
);

let taxaEntrega = 0;
let enderecoCliente = "";

if (destinoPedido == "1") {
    alert("Voce escolheu retirar na pizzaria.");
} else if (destinoPedido == "2") {
    taxaEntrega = 7;
    enderecoCliente = prompt("Digite seu endereco completo:");
} else {
    alert("Opcao de recebimento invalida!");
}


let valorFinal = subtotalPizzaria4827 + taxaEntrega;

alert(
    "RESUMO DO PEDIDO\n\n" +
    "Cliente: " + nomeClientePedido + "\n" +
    "Sabor: " + nomeSabor + "\n" +
    "Preco do tamanho: R$ " + precoTamanho01Pizza.toFixed(2) + "\n" +
    "Acrescimo do sabor: R$ " + acrescimoSabor.toFixed(2) + "\n" +
    "Subtotal: R$ " + subtotalPizzaria4827.toFixed(2) + "\n" +
    "Taxa de entrega: R$ " + taxaEntrega.toFixed(2) + "\n" +
    "Endereco: " + enderecoCliente + "\n\n" +
    "TOTAL: R$ " + valorFinal.toFixed(2) + "\n\n" +
    "Obrigado por pedir na nossa pizzaria!"


);
