const GachaLog = require('../../../models/gacha-log');

async function getHistoryByUserId(userId) {
  return GachaLog.find({ userId }).sort({ createdAt: -1 });
}

async function countWinnersByPrize(prizeName) {
  return GachaLog.countDocuments({ prizeName });
}

module.exports = {
  getHistoryByUserId,
  countWinnersByPrize,
};
