// ======================================
// CONFIGURAÇÕES E DADOS
// ======================================
const heroi = {                     // Aqui começa a jornada do nosso herói Alba
  name: "Alba",
  nivel: 1,
  xpNecessario: 500,
  experiencia: 0,
  experienciaTotal: 0,
  mobDerrotados: 0,
};

// Aqui são os emojis que o bravo herói
// Vai receber quando alguma variável for chamada por uma ação de Alba
const EMOJI = {
  heroi: "🧙",
  espada: "⚔️",

  monstro: "👹",
  elite: "💀",
  chefe: "🐉",

  xp: "✨",
  levelUp: "🎉",

  rank: "🏆",
  coroa: "👑",

  progresso: "📈",
  alvo: "🎯",

  info: "📜",
  alerta: "⚠️",
};

//========================================
// Função para determinar o rank do herói
//========================================
function obterRank() {
  let rank = "";

  // Regras de rank baseadas na experiência total do herói
  if (heroi.experienciaTotal === 0) {
    rank = `${EMOJI.alerta} Sem rank ${EMOJI.alerta}`;
    console.log(`${EMOJI.info} Você é iniciante e ainda não possui rank.`);
  } else if (heroi.experienciaTotal >= 1 && heroi.experienciaTotal <= 1000) {
    rank = "Ferro";
  } else if (heroi.experienciaTotal >= 1001 && heroi.experienciaTotal <= 2000) {
    rank = "Bronze";
  } else if (heroi.experienciaTotal >= 2001 && heroi.experienciaTotal <= 5000) {
    rank = "Prata";
  } else if (heroi.experienciaTotal >= 5001 && heroi.experienciaTotal <= 7000) {
    rank = "Ouro";
  } else if (heroi.experienciaTotal >= 7001 && heroi.experienciaTotal <= 8000) {
    rank = "Platina";
  } else if (heroi.experienciaTotal >= 8001 && heroi.experienciaTotal <= 9000) {
    rank = "Ascendente";
  } else if (heroi.experienciaTotal >= 9001 && heroi.experienciaTotal <= 10000) {
    rank = "Imortal";
  } else {
    rank = "Radiante";
  }

  return `${EMOJI.rank} O herói ${heroi.name} está no Rank [${rank}] com ${heroi.experienciaTotal} de XP total!`;
}

// Função responsável por adicionar XP e verificar se o herói subiu de nível
function ganharNivel(quantidadeDeXP) {
  heroi.experiencia += quantidadeDeXP;
  heroi.experienciaTotal += quantidadeDeXP;

  // Enquanto a experiência for suficiente, o herói sobe de nível
  while (heroi.experiencia >= heroi.xpNecessario) {
    heroi.experiencia -= heroi.xpNecessario;
    heroi.nivel++;
    heroi.xpNecessario += 100;

    let xpFaltante = heroi.xpNecessario - heroi.experiencia;
    let porcentagem = 0;

    if (xpFaltante < 0) {
      xpFaltante = 0;
      porcentagem = 100;
    } else {
      let xpAcumuladaNoNivel = heroi.xpNecessario - xpFaltante;
      porcentagem = (xpAcumuladaNoNivel / heroi.xpNecessario) * 100;
    }

    console.log(`\n══════════ ${EMOJI.levelUp} LEVEL UP! ══════════`);
    console.log(`${EMOJI.heroi} ${heroi.name} subiu para o nível ${heroi.nivel}!`);
    console.log(`${EMOJI.alvo} XP faltante para o próximo nível: ${xpFaltante}`);
    console.log(`${EMOJI.progresso} Progresso: ${porcentagem.toFixed(2)}%`);
    console.log("══════════════════════════════════\n");
  }
}

//  Aqui você acompanha o progresso do nosso herói com mostraStatus()
function mostrarStatus() {
  let xpFaltante = heroi.xpNecessario - heroi.experiencia;
  let porcentagem = (heroi.experiencia / heroi.xpNecessario) * 100;

  console.log("\n══════════ 📊 STATUS DO HERÓI ══════════");
  console.log(`${EMOJI.heroi} Herói: ${heroi.name}`);
  console.log(`${EMOJI.levelUp} Nível: ${heroi.nivel}`);
  console.log(`${EMOJI.xp} XP atual: ${heroi.experiencia} / ${heroi.xpNecessario}`);
  console.log(`${EMOJI.alvo} XP faltante: ${xpFaltante}`);
  console.log(`${EMOJI.progresso} Progresso: ${porcentagem.toFixed(2)}%`);
  console.log(`${EMOJI.espada} Mobs derrotados: ${heroi.mobDerrotados}`);
  console.log("═══════════════════════════════════════\n");
}

// ======================================
// FUNÇÕES DE COMBATE
// ======================================
// A batalha vai ser soterada por um dado , de  1 a 6  , use a batalhaMob() para começar
function batalhaMob() {
  let dado = Math.floor(Math.random() * 6) + 1;
  let mob = "";
  let xpGanho = 0;

  if (dado <= 3) {
    mob = `${EMOJI.monstro} Monstro Comum`;
    xpGanho += 100;
  } else if (dado === 4 || dado === 5) {
    mob = `${EMOJI.elite} Monstro de Elite`;
    xpGanho += 500;
  } else {
    mob = `${EMOJI.chefe} Chefe`;
    xpGanho += 1500;
  }

  heroi.mobDerrotados++;

  console.log(`\n══════════ ${EMOJI.espada} BATALHA ══════════`);
  console.log(`${EMOJI.heroi} O herói ${heroi.name} derrotou: ${mob}`);
  console.log(`${EMOJI.xp} XP recebido: ${xpGanho}`);
  console.log("════════════════════════════════\n");

  ganharNivel(xpGanho);

  console.log(obterRank());
  
}

// ======================================
// INÍCIO DO JOGO
// ======================================
// Use a função batalhamob() para começar a aventura do nosso herói Alba
// E mostrarStatus() para acompanhar seu progresso