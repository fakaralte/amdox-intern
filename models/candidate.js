const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: {
    type: String
  },
  skills: [String],
  resume: {
    type: String   // store file path or URL
  }
}, { timestamps: true });

module.exports = mongoose.model('Candidate', candidateSchema);
