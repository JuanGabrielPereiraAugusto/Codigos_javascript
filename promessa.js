//promessa
const pizza = new Promise((resolve, reject) =>  {
    const temPizza = true;
    if (temPizza) {
        resolve("Aqui está sua pizza!");
    } else {
        reject("Desculpe, não temos pizza.");
    }
});
//consumindo a promessa
pizza
    .then((mensagem) => {
        console.log(mensagem);
    })
    .catch((erro) => {
        console.log(erro);
    });

// Usando async/await
const PrepararPizza = (sabor) => {
    return new Promise((resolve) => {   
        setTimeout(() => {
            resolve(`Pizza de ${sabor} está pronta!`);
        }, 4000);
    });
};


const fazerPedido = async (sabor) => {
    try {
        const mensagem = await PrepararPizza(sabor);
        console.log(mensagem);
    } catch (erro) {
        console.log(erro);
    }
};

// Fazendo um pedido
fazerPedido("marguerita");


//encadeamento de promessas
const prepararPizza = (sabor) => {
    return new Promise((resolve) => {   
        setTimeout(() => {
            resolve(`Pizza de ${sabor} está pronta!`);
        }, 2000);
    });
};
// Consumindo a função prepararPizza
prepararPizza("pepperoni")
    .then((mensagem) => {
        console.log(mensagem);
    });



