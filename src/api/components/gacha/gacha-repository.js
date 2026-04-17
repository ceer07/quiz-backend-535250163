const GachaLog = require('../../../models/gacha-log');

async function countUserGachaToday(userId) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  return GachaLog.countDocuments({
    userId,
    createdAt: {
      $gte: startOfDay,
      $lte: endOfDay,
    },
  });
}

async function countPrizeWinners(prizeName) {
  return GachaLog.countDocuments({
    prizeName,
  });
}

async function saveGachaResult(userId, prizeName) {
  return GachaLog.create({
    userId,
    prizeName,
  });
}

module.exports = {
  countUserGachaToday,
  countPrizeWinners,
  saveGachaResult,
};
