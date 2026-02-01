const express = require("express");
const router = express.Router();
const Order = require("../Models/OrderModel");
const filterByReference = require("../Functions/FilterByRefrence");
const isDateBetween = require("../Functions/isDateBetween");
const QueryToTeeth = require("../Functions/QueryToTeeth");
const Doctorsmodel = require("../Models/Doctorsmodel");
const Hospitalmodel = require("../Models/Hospitalmodel");
const CodeToDoctor = require("../Functions/CodeToDoctor");
const CodeToHospital = require("../Functions/CodeToHospital");
const CodeToDoctorSingle = require("../Functions/CodeToDoctorSingle");
const CodeToHospitalSingle = require("../Functions/CodeToHospitalSingle");
const OrderPrice = require("../Models/OrdersPrices");
const ContractModel = require("../Models/Contractsmodel");
// Create New Order
router.post("/addnew", async (req, res) => {
  try {
    const newOrder = new Order({
      ...req.body,
      sentDate: "notsend",
    });
    await newOrder.save();
    res.status(201).send("Order created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.get("/Calculate", async (req, res) => {
  try {
    const Date = req.query.Date;
    let Types = {};
    let hospitals = {};
    const [Year, Month, Day] = Date.split("/");
    const AllOrders = await Order.find({}, { _id: 0 });

    const FilteredOrders = AllOrders.filter((item) => {
      return (
        (Number(item.comingdate.split("/")[0]) === Number(Year)) &
        (Number(item.comingdate.split("/")[1]) === Number(Month))
      );
    });
    let contracts = await ContractModel.find({}, { _id: 0 });
    contracts = contracts.filter((item) =>
      isDateBetween(Date, item.startdate, item.enddate)
    );
    let AllowedCodes = [];
    contracts.forEach((item) => {
      AllowedCodes.push(Number(item.code));
    });
    let relatedHospitals = [];
    contracts.forEach((it) => {
      relatedHospitals.push({
        contractcode: Number(it.code),
        hospitalcode: it.hospital,
      });
    });

    let OrdersPrices = await OrderPrice.find(
      { code: { $in: AllowedCodes } },
      { _id: 0 }
    );
    console.log(contracts);
    OrdersPrices.forEach((item, index) => {
      OrdersPrices[index] = {
        ...item._doc,
        hospitalcode: contracts.filter((i) => i.code === item._doc.code)[0]
          .hospital,
      };
    });
    console.log(OrdersPrices);
    const HospitalsDetails = await Hospitalmodel.find();
    FilteredOrders.map((item) => {
      Types[item.type]
        ? (Types[item.type] += 1)
        : (Types = { ...Types, [item.type]: 1 });
    });
    FilteredOrders.map((item) => {
      !hospitals[item.hospital]
        ? (hospitals = { ...hospitals, [item.hospital]: {} })
        : (hospitals = { ...hospitals });
    });
    Object.keys(hospitals).map((item) => {
      FilteredOrders.map((i) =>
        Number(i.hospital) === Number(item)
          ? hospitals[item][i.type]
            ? (hospitals[item][i.type] += 1)
            : (hospitals[item] = { ...hospitals[item], [i.type]: 1 })
          : null
      );
    });
    const codeToNameMap = {};
    HospitalsDetails.forEach((hospital) => {
      codeToNameMap[hospital.code] = hospital.name;
    });
    const newObject = {};
    Object.keys(hospitals).map((item) =>
      Object.keys(hospitals[item]).map((i) => {
        hospitals[item] = {
          ...hospitals[item],
          Price: hospitals[item].Price
            ? hospitals[item].Price +
              Number(hospitals[item][i]) *
                Number(
                  OrdersPrices.filter((j) => {
                    return (
                      (j.name.toLowerCase() === i.toLowerCase()) &
                      (Number(j.hospitalcode) === Number(item))
                    );
                  })[0].price
                )
            : Number(hospitals[item][i]) *
              Number(
                OrdersPrices.filter((j) => {
                  return (
                    (j.name.toLowerCase() === i.toLowerCase()) &
                    (Number(j.hospitalcode) === Number(item))
                  );
                })[0].price
              ),
        };
      })
    );
    Object.entries(hospitals).forEach(([code, value]) => {
      const name = codeToNameMap[code]; // نام بیمارستان متناظر با code
      if (name) {
        // اگر name وجود داشت، آن را به شیء جدید اضافه کن
        newObject[name] = value;
      }
    });
    let WholeMonthSalary = 0;
    Object.keys(newObject).forEach(
      (item) => (WholeMonthSalary += newObject[item]["Price"])
    );
    res.status(200).json({
      "divided by hospitals": newObject,
      "all data": Types,
      "whole month": WholeMonthSalary,
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});
// Get All Orders
// http://localhost:3000/orders/all?filters={"type":["type1"],"doctor":[1]}&dateFilter={"dateField":"orderDate","startDate":"1402-01-01","endDate":"1402-12-29"}
router.get("/all", async (req, res) => {
  try {
    let orders = await Order.find({}, { _id: 0 });
    const Doctors = await Doctorsmodel.find({}, { _id: 0 });
    const Hospitals = await Hospitalmodel.find({}, { _id: 0 });

    // اعمال فیلترهای اصلی اگر وجود داشت
    if (req.query.filters) {
      const filters = JSON.parse(req.query.filters);

      // فیلتر بر اساس status
      if (filters.status && filters.status.length > 0) {
        orders = orders.filter((order) =>
          filters.status.includes(order.status)
        );
      }

      // فیلتر بر اساس type (آرایه‌ای از رشته‌ها)
      if (filters.type && filters.type.length > 0) {
        orders = orders.filter((order) => filters.type.includes(order.type));
      }

      // فیلتر بر اساس doctor (آرایه‌ای از اعداد)
      if (filters.doctor && filters.doctor.length > 0) {
        const doctorCodes = filters.doctor.map(Number); // تبدیل به عدد برای اطمینان
        orders = orders.filter((order) => doctorCodes.includes(order.doctor));
      }

      // فیلتر بر اساس hospital (آرایه‌ای از اعداد)
      if (filters.hospital && filters.hospital.length > 0) {
        const hospitalCodes = filters.hospital.map(Number); // تبدیل به عدد برای اطمینان
        orders = orders.filter((order) =>
          hospitalCodes.includes(order.hospital)
        );
      }
    }

    // اعمال فیلتر تاریخ اگر وجود داشت
    if (req.query.dateFilter) {
      const { dateField, startDate, endDate } = JSON.parse(
        req.query.dateFilter
      );
      orders = orders.filter((order) => {
        return isDateBetween(order[dateField], startDate, endDate);
      });
    }

    const ordersWithDocs = CodeToDoctor(orders, Doctors);
    const ordersWithHospitals = CodeToHospital(ordersWithDocs, Hospitals);
    res.status(200).json(ordersWithHospitals);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get Order by Code
router.get("/:code", async (req, res) => {
  try {
    const order = await Order.findOne({ code: req.params.code });
    const Doctors = await Doctorsmodel.find({}, { _id: 0 });
    const Hospitals = await Hospitalmodel.find({}, { _id: 0 });
    if (!order) return res.status(404).send("Order not found");

    const NewOrder = { ...order._doc, teeth: QueryToTeeth(order.teeth) };
    const orderWithDoc = CodeToDoctorSingle(NewOrder, Doctors);
    const orderWithHospital = [CodeToHospitalSingle(orderWithDoc, Hospitals)];
    res.status(200).json(orderWithHospital);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Update Order
router.put("/:code", async (req, res) => {
  try {
    const updatedOrder = await Order.findOneAndUpdate(
      { code: req.params.code },
      req.body,
      { new: true }
    );
    if (!updatedOrder) return res.status(404).send("Order not found");
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Update Sent Date Only
router.patch("/:code/sent-date", async (req, res) => {
  try {
    const { sentDate } = req.body;
    if (!sentDate) return res.status(400).send("sentDate is required");

    const updatedOrder = await Order.findOneAndUpdate(
      { code: req.params.code },
      { sentDate },
      { new: true }
    );
    if (!updatedOrder) return res.status(404).send("Order not found");
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// Delete Order by Code
router.delete("/delete/:code", async (req, res) => {
  try {
    const deletedOrder = await Order.findOneAndDelete({
      code: req.params.code,
    });
    if (!deletedOrder) return res.status(404).send("Order not found");
    res.status(200).json({
      message: "Order deleted successfully",
      deletedOrder,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
