const express = require("express");
const router = express.Router();
const Doctor = require("../Models/Doctorsmodel");

// Create New Doctor
router.post("/addnew", async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    await newDoctor.save();
    res.status(201).send("Doctor created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get All Doctors
router.get("/all", async (req, res) => {
  try {
    const doctors = await Doctor.find({}, { _id: 0 });
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findOne({ code: id });
    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// Delete Doctor by Code
router.delete("/delete/:code", async (req, res) => {
  try {
    const { code } = req.params;
    const deletedDoctor = await Doctor.findOneAndDelete({ code: code });

    if (!deletedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({
      message: "Doctor deleted successfully",
      deletedDoctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
