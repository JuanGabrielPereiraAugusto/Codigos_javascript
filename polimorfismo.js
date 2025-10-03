class Animal {
  fazerSom() {
    console.log("Algum som genérico...");
  }
}

class Cachorro extends Animal {
  fazerSom() {
    console.log("Au au!");
  }
}

class Gato extends Animal {
  fazerSom() {
    console.log("Miau!");
  }
}

const animais = [new Cachorro(), new Gato(), new Animal()];

for (const animal of animais) {
  animal.fazerSom();
}
