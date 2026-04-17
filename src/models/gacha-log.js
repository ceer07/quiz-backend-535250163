const mongoose = require('mongoose');

const gachaLogSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  prizeName: { type: String, required: true }, // Diisi nama hadiah, atau 'Zonk' jika tidak menang
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('GachaLog', gachaLogSchema);
