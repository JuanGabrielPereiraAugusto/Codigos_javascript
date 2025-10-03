// JSON - JavaScript Object Notation

let json = {
    name: "juan",
    idade: 18,
    cidade: "Jaboticabal",
    altura: 1.90,
    produtos: [
        {
            nome: "Arroz",
            preco: 20.00
        },
        {
            nome: "Feijão",
            preco: 8.00
        }
    ]
}

// Acessando os dados do JSON
acessar(json)

function acessar(dados){
    console.log(`O nome é ${dados.name}, a idade é ${dados.idade}, a cidade é ${dados.cidade} e a altura é ${dados.altura}.`);
}

// Acessando os dados do array dentro do JSON
for (i in json.produtos){
    console.log(`O produto é ${json.produtos[i].nome} e o preço é ${json.produtos[i].preco}`);
}
