const express = require("express");
const router = express.Router();
const Hospitals = require("../Models/Hospitalmodel");

// Create New Hospital
router.post("/addnew", async (req, res) => {
  try {
    const newHospital = new Hospitals(req.body);
    await newHospital.save();
    res.status(201).send("Hospital created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get All Hospitals
router.get("/all", async (req, res) => {
  try {
    const hospitals = await Hospitals.find({}, { _id: 0 });
    res.status(200).json(hospitals);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.get("/get/:id", async (req, res) => {
  try {
    const hospital = await Hospitals.findOne({ id: req.params.id });
    res.status(200).json(hospital);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// Delete Hospital by ID
router.delete("/delete/:id", async (req, res) => {
  try {
    const deletedHospital = await Hospitals.findByIdAndDelete(req.params.id);
    if (!deletedHospital) return res.status(404).send("Hospital not found");
    res.status(200).json({
      message: "Hospital deleted successfully",
      deletedHospital,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});
module.exports = router;
