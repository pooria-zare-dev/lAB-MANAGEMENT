const express = require("express");
const mongoose = require(`mongoose`);
const app = express();
const OrderSchema = new mongoose.Schema({
  code: String,
  firstName: String,
  lastName: String,
  doctor: Number,
  hospital: Number,
  teeth: String,
  type: String,
  color: String,
  details: String,
  comingdate: String,
  sentDate: String,
});
const OrderModel = mongoose.model("orders", OrderSchema);
module.exports = OrderModel;
