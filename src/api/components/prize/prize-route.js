const express = require('express');
const prizeController = require('./prize-controller');

const route = express.Router();

module.exports = (app) => {
  // Prefix untuk endpoint di folder ini
  app.use('/prize', route);

  // Endpoint 1: Cek histori berdasarkan parameter ID di URL (Method: GET)
  route.get('/history/:userId', prizeController.getUserHistory);

  // Endpoint 2: Cek sisa kuota semua hadiah (Method: GET)
  route.get('/quota', prizeController.getPrizesQuota);
};
