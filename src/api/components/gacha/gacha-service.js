const gachaRepository = require('./gacha-repository');

const PRIZE_LIST = [
  { name: 'Emas 10 gram', maxQuota: 1, chance: 0.02 }, // Peluang 2%
  { name: 'Smartphone X', maxQuota: 5, chance: 0.05 }, // Peluang 5%
  { name: 'Smartwatch Y', maxQuota: 10, chance: 0.08 }, // Peluang 8%
  { name: 'Voucher Rp100.000', maxQuota: 100, chance: 0.2 }, // Peluang 20%
  { name: 'Pulsa Rp50.000', maxQuota: 500, chance: 0.45 }, // Peluang 45%
];
// Sisa peluang (20%) secara otomatis akan dianggap zonk

async function playGacha(userId) {
  const dailyCount = await gachaRepository.countUserGachaToday(userId);
  if (dailyCount >= 5) {
    throw new Error('LIMIT_EXCEEDED');
  }

  let selectedPrize = null;
  const randomSpin = Math.random();
  let cumulativeChance = 0;

  PRIZE_LIST.forEach((prize) => {
    cumulativeChance += prize.chance;
    if (randomSpin <= cumulativeChance && !selectedPrize) {
      selectedPrize = prize;
    }
  });

  if (selectedPrize) {
    const winnerCount = await gachaRepository.countPrizeWinners(
      selectedPrize.name
    );

    if (winnerCount >= selectedPrize.maxQuota) {
      selectedPrize = null;
    }
  }

  const resultName = selectedPrize ? selectedPrize.name : 'Zonk';
  await gachaRepository.saveGachaResult(userId, resultName);

  if (selectedPrize) {
    return {
      isWin: true,
      prize: selectedPrize.name,
      message: `Selamat! Anda berhasil mendapatkan ${selectedPrize.name}!`,
    };
  }

  return {
    isWin: false,
    prize: null,

    message:
      'Informasi: Anda tidak memenangkan hadiah apapun. Silakan coba lagi!',
  };
}

module.exports = {
  playGacha,
};
