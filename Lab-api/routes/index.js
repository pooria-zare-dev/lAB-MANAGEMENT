const express = require("express");
const router = express.Router();

// Import Routes
const orderRoutes = require("./orderroutes");
const userRoutes = require("./userroutes");
const hospitalRoutes = require("./hospitalroutes");
const doctorRoutes = require("./doctorroutes");
const workPriceRoutes = require("./workpriceroutes");
const reportRoutes = require("./reportroutes");
const authRoutes = require("./authroutes");
const contractRoutes = require("./contractroutes");
// Use Routes
router.use("/orders", orderRoutes);
router.use("/users", userRoutes);
router.use("/hospitals", hospitalRoutes);
router.use("/doctors", doctorRoutes);
router.use("/work-prices", workPriceRoutes);
router.use("/reports", reportRoutes);
router.use("/auth", authRoutes);
router.use("/contracts", contractRoutes);

module.exports = router;
