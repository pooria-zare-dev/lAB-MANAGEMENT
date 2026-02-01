const mongoose = require("mongoose");
const express = require("express");

const ContractSchema = new mongoose.Schema({
  code: Number,
  hospital: Number,
  startdate: String,
  enddate: String,
});
const ContractModel = new mongoose.model("contracts", ContractSchema);
module.exports = ContractModel;
