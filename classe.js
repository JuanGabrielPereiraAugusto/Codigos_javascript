class Heroi {
    constructor(nome, idade, tipo = ["guerreiro", "mago", "monge", "ninja"]) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar(ataque) {
        console.log(`O ${this.nome} é da classe ${this.tipo} e atacou usando a:`)

        if (ataque === "mago") {
            console.log("magia")
        } else if (ataque === "guerreiro") {
            console.log("espada")
        } else if (ataque === "monge") {
            console.log("artes marciais")
        } else if (ataque === "ninja") {
            console.log("shurikens")
        }
    }
}

const heroi1 = new Heroi("Ryu", 25, "mago")
heroi1.atacar("mago")
