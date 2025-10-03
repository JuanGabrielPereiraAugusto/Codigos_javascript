
// Função sem retorno
function andar(direcao) {   
    console.log(`Andando para ${direcao}`);
}
andar('norte');
andar('sul');
andar('leste');
andar('oeste');

// Função com retorno
function somar(a, b) {
    return a + b;
}

console.log(somar(2, 3)); // 5

// Função com valor padrão
function multiplicar(a, b = 1) {
    return a * b;
}
console.log(multiplicar(5)); // 5
console.log(multiplicar(5, 2)); // 10

// Função anônima
const dividir = function(a, b) {
    return a / b;
};

console.log(dividir(10, 2)); // 5

// Função arrow
const subtrair = (a, b) => a - b;

console.log(subtrair(10, 5)); // 5

// Função callback
function executarOperacao(a, b, operacao) {
    return operacao(a, b);
}

console.log(executarOperacao(10, 5, somar)); // 15
console.log(executarOperacao(10, 5, subtrair));
