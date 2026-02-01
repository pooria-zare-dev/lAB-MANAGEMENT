const express = require("express");
const router = express.Router();
const WorksPriceList = require("../Models/WorksPriceList");
const singleworkprice = require("../Models/SingleWorkModel");

// Create New Work Price List
router.post("/list/addnew", async (req, res) => {
  try {
    const newList = new WorksPriceList({
      ...req.body,
      enddate: "onprogress",
    });
    await newList.save();
    res.status(201).send("Work price list created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Create New Work Price Item
router.post("/item/addnew", async (req, res) => {
  try {
    const newItem = new singleworkprice(req.body);
    await newItem.save();
    res.status(201).send("Work price item created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get All Work Price Lists
router.get("/list/all", async (req, res) => {
  try {
    const lists = await singleworkprice.find();

    res.status(200).json(lists);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.get("/list/allnames", async (req, res) => {
  try {
    //const lists = await singleworkprice.find();
    const lists = await singleworkprice.distinct("name");

    res.status(200).json(lists);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get Work Prices by List ID
router.get("/item/:id", async (req, res) => {
  try {
    const items = await singleworkprice.find({
      relatedlistcode: req.params.id,
    });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
