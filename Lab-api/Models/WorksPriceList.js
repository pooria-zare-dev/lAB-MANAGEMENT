const mongoose = require(`mongoose`);
const express = require("express");

const WorksPricesSchema = new mongoose.Schema({
  startdate: String,
  enddate: String,
  listcode: Number,
});
const WorkPriceModel = mongoose.model("WorkPricelist", WorksPricesSchema);
module.exports = WorkPriceModel;
