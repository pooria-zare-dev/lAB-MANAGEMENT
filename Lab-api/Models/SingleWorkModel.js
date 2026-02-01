const mongoose = require(`mongoose`);
const express = require("express");

const SingleWorkPriceSchema = new mongoose.Schema({
  name: String,
  price: Number,
  relatedlistcode: Number,
});
const SingleWorkPriceModel = mongoose.model(
  "singleworkprice",
  SingleWorkPriceSchema
);
module.exports = SingleWorkPriceModel;
