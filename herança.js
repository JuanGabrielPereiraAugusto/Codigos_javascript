// Classe Pai
class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  emitirSom() {
    console.log("Algum som de animal...");
  }
}

// Classe Filha (herda de Animal)
class Cachorro extends Animal {
  emitirSom() {
    console.log("Au au!");
  }
}

const rex = new Cachorro("Rex");
console.log(rex.nome);   // 👉 "Rex" (herdado do pai)
rex.emitirSom();         // 👉 "Au au!" (método sobrescrito)
