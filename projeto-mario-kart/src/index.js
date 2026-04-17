const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ⏳ esperar o usuário digitar "start"
function waitStart() {
  return new Promise((resolve) => {
    rl.question("👉 Digite 'start' para continuar: ", (answer) => {
      if (answer.toLowerCase() === "start") {
        resolve();
      } else {
        console.log("❌ Digita 'start' direito aí...");
        resolve(waitStart());
      }
    });
  });
}

const player1 = {
  NOME: "Homem de Ferro",
  VIDA: 20,
  ATAQUE: 5,
  DEFESA: 3,
};

const player2 = {
  NOME: "Capitão América",
  VIDA: 20,
  ATAQUE: 4,
  DEFESA: 4,
};

// 🎲 dado
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

// 📢 log bonito
function logTurn(attacker, defender, attackTotal, defenseTotal, damage) {
  console.log(`\n${attacker.NOME} atacou! 💥`);
  console.log(
    `${attacker.NOME} (${attackTotal}) vs ${defender.NOME} (${defenseTotal})`
  );

  if (damage > 0) {
    console.log(`🔥 Dano causado: ${damage}`);
  } else {
    console.log(`🛡️ ${defender.NOME} defendeu o ataque!`);
  }
}

// 🥊 combate
async function fight(p1, p2) {
  let round = 1;

  while (p1.VIDA > 0 && p2.VIDA > 0) {
    await waitStart();

    console.log(`\n============================`);
    console.log(`⚔️ TURNO ${round}`);
    console.log(`❤️ ${p1.NOME}: ${p1.VIDA} HP`);
    console.log(`❤️ ${p2.NOME}: ${p2.VIDA} HP`);

    // jogador 1 ataca
    let attack1 = rollDice() + p1.ATAQUE;
    let defense2 = rollDice() + p2.DEFESA;

    let damage1 = attack1 > defense2 ? attack1 - defense2 : 0;
    p2.VIDA -= damage1;

    logTurn(p1, p2, attack1, defense2, damage1);

    if (p2.VIDA <= 0) break;

    // jogador 2 ataca
    let attack2 = rollDice() + p2.ATAQUE;
    let defense1 = rollDice() + p1.DEFESA;

    let damage2 = attack2 > defense1 ? attack2 - defense1 : 0;
    p1.VIDA -= damage2;

    logTurn(p2, p1, attack2, defense1, damage2);

    round++;
  }
}

// 🏆 vencedor
function declareWinner(p1, p2) {
  console.log(`\n============================`);
  console.log("🏁 FIM DA LUTA");

  if (p1.VIDA > 0) {
    console.log(`🏆 ${p1.NOME} venceu!`);
  } else {
    console.log(`🏆 ${p2.NOME} venceu!`);
  }
}

// 🚀 iniciar
(async function main() {
  console.log(`🔥 BATALHA: ${player1.NOME} VS ${player2.NOME} 🔥`);

  await fight(player1, player2);
  declareWinner(player1, player2);

  rl.close(); // ✅ AGORA SIM no lugar certo
})();