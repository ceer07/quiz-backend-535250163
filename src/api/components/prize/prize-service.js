const prizeRepository = require('./prize-repository');

const PRIZE_LIST = [
  { name: 'Emas 10 gram', maxQuota: 1 },
  { name: 'Smartphone X', maxQuota: 5 },
  { name: 'Smartwatch Y', maxQuota: 10 },
  { name: 'Voucher Rp100.000', maxQuota: 100 },
  { name: 'Pulsa Rp50.000', maxQuota: 500 },
];

async function getUserHistory(userId) {
  const rawHistory = await prizeRepository.getHistoryByUserId(userId);

  return rawHistory.map((log) => ({
    tanggal: log.createdAt,
    hadiah: log.prizeName,
    status: log.prizeName !== 'Zonk' ? 'Menang' : 'Kalah',
  }));
}

async function getRemainingQuotas() {
  const quotaReport = await Promise.all(
    PRIZE_LIST.map(async (prize) => {
      const winnerCount = await prizeRepository.countWinnersByPrize(prize.name);
      const remaining = prize.maxQuota - winnerCount;

      return {
        namaHadiah: prize.name,
        kuotaMaksimal: prize.maxQuota,
        jumlahPemenang: winnerCount,
        sisaKuota: remaining > 0 ? remaining : 0,
      };
    })
  );

  return quotaReport;
}

module.exports = {
  getUserHistory,
  getRemainingQuotas,
};
