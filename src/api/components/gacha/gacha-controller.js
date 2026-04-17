const gachaService = require('./gacha-service');

async function playGacha(req, res, next) {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        statusCode: 400,
        message: 'userId sangat diperlukan untuk mengakses endpoint ini.',
      });
    }

    const result = await gachaService.playGacha(userId);

    return res.status(200).json({
      statusCode: 200,
      message: 'Permintaan undian berhasil diproses.',
      data: result,
    });
  } catch (error) {
    if (error.message === 'LIMIT_EXCEEDED') {
      return res.status(403).json({
        statusCode: 403,
        message:
          'Gagal bermain. Kamu sudah mencapai batas maksimal 5 kali gacha untuk hari ini.',
      });
    }

    return next(error);
  }
}

module.exports = {
  playGacha,
};
