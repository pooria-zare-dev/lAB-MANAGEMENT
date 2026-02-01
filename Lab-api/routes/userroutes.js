const express = require("express");
const router = express.Router();
const User = require("../models/UserModel");

// Create New User
router.post("/addnew", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).send("User created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get All Users
router.get("/all", async (req, res) => {
  try {
    // بررسی وجود پارامتر admin در query string
    const isAdmin = req.query.admin !== undefined;

    // تعیین projection بر اساس وجود پارامتر admin
    const projection = isAdmin
      ? {} // اگر admin وجود دارد، همه فیلدها را برگردان
      : { name: 1, _id: 0, code: 1, username: 1, lastname: 1 }; // در غیر این صورت فقط فیلدهای مشخص شده

    const users = await User.find({}, projection);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true } // new: true برای برگرداندن document بروز شده
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
module.exports = router;
