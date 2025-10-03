function combinarNomePokemon(parteInicial) {
  // Lista de sufixos mágicos para criar o nome completo
  const sufixosMagicos = [
    "chu",     // como em Pikachu
    "saur",    // como em Bulbasaur
    "mander",  // como em Charmander
    "lax",     // como em Snorlax
    "dos",     // como em Zapdos
    "don",     // como em Garchomp
    "mon"      // clássico de Digimon… ops! 😅
  ];
  
  // Escolhe um sufixo aleatório
  const indice = Math.floor(Math.random() * sufixosMagicos.length);
  const sufixoEscolhido = sufixosMagicos[indice];

  // Combina a parte inicial com o sufixo escolhido
  const nomeCompleto = parteInicial + sufixoEscolhido;

  return nomeCompleto;
}

// Exemplo de uso:
console.log(combinarNomePokemon("Pika"));   // Ex.: "Pikachu"
console.log(combinarNomePokemon("Bulba"));  // Ex.: "Bulbasaur"
console.log(combinarNomePokemon("Char"));   // Ex.: "Charmander"
