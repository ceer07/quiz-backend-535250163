const prizeService = require('./prize-service');

async function getUserHistory(req, res, next) {
  try {
    // Kita ambil userId dari parameter URL (misal: /api/prize/history/user-123)
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        statusCode: 400,
        message: 'Parameter userId wajib diisi.',
      });
    }

    const history = await prizeService.getUserHistory(userId);

    return res.status(200).json({
      statusCode: 200,
      message: `Berhasil mengambil histori gacha untuk user ${userId}`,
      data: history,
    });
  } catch (error) {
    return next(error);
  }
}

async function getPrizesQuota(req, res, next) {
  try {
    const quotas = await prizeService.getRemainingQuotas();

    return res.status(200).json({
      statusCode: 200,
      message: 'Berhasil mengambil informasi sisa kuota hadiah.',
      data: quotas,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getUserHistory,
  getPrizesQuota,
};
