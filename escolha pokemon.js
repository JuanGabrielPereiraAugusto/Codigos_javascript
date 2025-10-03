let escolhapokemon = 2;

function escolherpokemon(escolhapokemon) {
   switch (escolhapokemon) {
      case 1:
         return "Bulbassauro";
      case 2:
         return "Charmander";
      case 3:
         return "Squirtle";
      default:
         return "Pikachu";
   }
}

console.log(`Voce escolheu o ${escolherpokemon(escolhapokemon)} como seu pokemon inicial!`);