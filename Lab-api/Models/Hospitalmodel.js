const express = require("express");
const mongoose = require(`mongoose`);
const app = express();
const HospitalSchema = new mongoose.Schema({
  name: String,
  code: Number,
});
const HospitalModel = new mongoose.model("Hospitals", HospitalSchema);
module.exports = HospitalModel;
