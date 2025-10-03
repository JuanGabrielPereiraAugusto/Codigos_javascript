const totalSalas = parseInt(gets(3));

const salaTesouro = [2,4,7];
const salaMostro = [3,6,8];

for (let i = 0; i < totalSalas; i++){

const temTesouro = salaTesouro.includes(i);
const temMonstro = salaMostro.includes(i);

if (temTesouro) {
        print("Tesouro na sala " + i + "!");
    } else if (temMonstro) {
        print("Monstro na sala " + i + "!");
    }
}