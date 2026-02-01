const mongoose = require("mongoose");
const express = require("express");

const OrderPriceSchema = new mongoose.Schema({
  code: Number,
  name: String,
  price: Number,
});
const OrderPriceModel = new mongoose.model("orderprices", OrderPriceSchema);
module.exports = OrderPriceModel;
