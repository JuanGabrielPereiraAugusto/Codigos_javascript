class ContaBancaria {
    #saldo = 0; // propriedade privada

    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor;
        }
    }

    verSaldo() {
        return this.#saldo;
    }
}

const conta = new ContaBancaria();
conta.depositar(100);
console.log(conta.verSaldo()); // ✅ 100

