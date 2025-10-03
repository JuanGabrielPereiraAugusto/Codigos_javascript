//for

for (let i = 0; i<5; i++) {
    console.log(i);
}

let pontosdevida = 0

for (let i = 0; i<10; i++) {
    pontosdevida += 1
    console.log(pontosdevida);
}

//while

let vidas = 0

while (vidas < 10) {
    vidas += 1
    console.log(vidas);
}

//do while
let contador = 0
do {
    console.log("Executa pelo menos uma vez");
    contador++
} while (contador < 3);

//for...of

let cores = ["vermelho", "azul", "verde", "amarelo"]

for (let cor of cores) {
    console.log(cor);
}

//for...in

let pessoa = {
    nome: "João",
    idade: 30,
    cidade: "São Paulo"
}

for (let chave in pessoa) {
    console.log(chave + ": " + pessoa[chave]);
}