const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/UserModel");
//User Auth without hashing(Bcrypt)
// // Login
// router.post("/login", async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const user = await User.findOne({ username });

//     if (!user || user.password !== password) {
//       return res.status(401).json({ error: "Invalid credentials" });
//     }

//     res.json({ message: "Login successful" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Register new user
// router.post("/register", async (req, res) => {
//   try {
//     const { username, name, lastname, password, phone, email, code, role } =
//       req.body;

//     // Check if user already exists
//     const existingUser = await User.findOne({ username });
//     if (existingUser) {
//       return res.status(400).json({ error: "Username already exists" });
//     }

//     // Create new user
//     const newUser = new User({
//       username,
//       name,
//       lastname,
//       password, // Note: In production, you should hash the password before saving
//       phone,
//       email,
//       code,
//       role: role || "user", // Default role is 'user' if not specified
//     });

//     // Save user to database
//     const savedUser = await newUser.save();

//     // Return the saved user (excluding password in production)
//     res.status(201).json({
//       message: "User created successfully",
//       user: {
//         id: savedUser._id,
//         username: savedUser.username,
//         name: savedUser.name,
//         lastname: savedUser.lastname,
//         email: savedUser.email,
//         role: savedUser.role,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });
// Login (با بررسی هش شده رمز عبور)
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // مقایسه رمز عبور با نسخه هش شده
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    res.json({ message: "Login successful", user: user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register new user (با هش کردن رمز عبور)
router.post("/register", async (req, res) => {
  try {
    const { username, name, lastname, password, phone, email, role } = req.body;

    // بررسی وجود کاربر
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists" });
    }

    // یافتن بالاترین مقدار کد در دیتابیس
    const userWithMaxCode = await User.findOne().sort({ code: -1 }).limit(1);
    const maxCode = userWithMaxCode ? userWithMaxCode.code : 0;
    const newCode = maxCode + 1;

    // هش کردن رمز عبور با salt factor 10
    const Security = 10;
    const hashedPassword = await bcrypt.hash(password, Security);

    // ایجاد کاربر جدید با رمز عبور هش شده
    const newUser = new User({
      username,
      name,
      lastname,
      password: hashedPassword,
      phone,
      email,
      code: newCode,
      role: role || "user",
    });

    // ذخیره کاربر در دیتابیس
    const savedUser = await newUser.save();

    // پاسخ بدون نمایش رمز عبور
    res.status(201).json({
      message: "User created successfully",
      user: {
        id: savedUser._id,
        username: savedUser.username,
        name: savedUser.name,
        lastname: savedUser.lastname,
        email: savedUser.email,
        code: savedUser.code,
        role: savedUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;
