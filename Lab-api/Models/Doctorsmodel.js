const express = require("express");
const mongoose = require(`mongoose`);
const app = express();
const DoctorSchema = new mongoose.Schema({
  name: String,
  hospital: Number,
  code: Number,
});
const DoctorModel = new mongoose.model("Doctors", DoctorSchema);
module.exports = DoctorModel;
