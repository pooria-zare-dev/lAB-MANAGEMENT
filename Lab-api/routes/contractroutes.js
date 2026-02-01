const express = require("express");
const router = express.Router();
const contracts = require("../Models/Contractsmodel");
const orderprice = require("../Models/OrdersPrices");
const ordertypes = require("../Models/OrdersPrices");
const WorksPriceList = require("../Models/WorksPriceList");
const isDateBetween = require("../Functions/isDateBetween");
const SingleWorkPrice = require("../Models/SingleWorkModel");
router.get("/getalltypes", async (req, res) => {
  try {
    const uniqueNames = await ordertypes.distinct("name");

    res.status(200).send(uniqueNames);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
router.get("/getallworktypes", async (req, res) => {
  try {
    //پیدا کردن لیست قیمتی مربوط به تاریخ
    const date = req.query.date;
    const Listcode = (await WorksPriceList.find()).filter((i) => {
      return isDateBetween(date, i.startdate, i.enddate);
    })[0].listcode;
    //گرفتن اسم و قیت آتم های همون لیست قیمت
    const WorksList = await SingleWorkPrice.find(
      { relatedlistcode: Listcode },
      { _id: 0, relatedlistcode: 0 }
    );
    res.status(200).send(WorksList);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
router.get("/getallcolors", async (req, res) => {
  try {
    const Colors = [
      "A1",
      "A2",
      "A3",
      "A3.5",
      "A4",
      "B1",
      "B2",
      "B3",
      "B4",
      "C1",
      "C2",
      "C3",
      "C4",
      "D2",
      "D3",
      "D4",
      "Blitch",
      "فاقد رنگ",
    ];
    res.status(200).send(Colors);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
router.post("/new", async (req, res) => {
  try {
    const { hospital, startdate, enddate, code } = req.body;
    const NewContract = new contracts({
      code: code,
      hostpital: hospital,
      startdate: startdate,
      enddate: enddate,
    });
    await NewContract.save();
    res.status(201).send("Contract created succesfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.put("/edit/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatecontract = await contracts.findOneAndUpdate(
      { code: id },
      req.body,
      {
        new: true,
      }
    );
    res.status(201).send(`${updatecontract} contract succesfully updated`);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// Update Specific Items by Contract Code with URL Parameters (Alternative)
router.put("/updateItems/:code", async (req, res) => {
  try {
    const { code } = req.params;
    const queryParams = req.query;
    const updates = [];

    // بررسی وجود پارامترهای آپدیت
    if (Object.keys(queryParams).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No items specified for update",
      });
    }

    // آپدیت هر آیتم به صورت جداگانه
    for (const [name, price] of Object.entries(queryParams)) {
      const result = await orderprice.findOneAndUpdate(
        { code: Number(code), name: name },
        { $set: { price: Number(price) } },
        { new: true }
      );

      if (result) {
        updates.push({
          name: name,
          price: result.price,
          status: "updated",
        });
      } else {
        updates.push({
          name: name,
          status: "not_found",
        });
      }
    }

    // بررسی اینکه حداقل یک آیتم آپدیت شده باشد
    const successfulUpdates = updates.filter((u) => u.status === "updated");

    if (successfulUpdates.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No matching items found for update",
        updates: updates,
      });
    }

    return res.status(200).json({
      success: true,
      message: `${successfulUpdates.length} items updated successfully`,
      updates: updates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
router.post("/newItem", async (req, res) => {
  try {
    const newContractItem = new orderprice(req.body);
    await newContractItem.save();
    res.status(201).send("Item added to contract succesfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
router.get("/getcontractitems/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const Items = await orderprice.find({ code: id });
    res.status(200).send(Items);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// edit contract items

// Delete Contract by Code
router.delete("/deleteContract/:code", async (req, res) => {
  try {
    const { code } = req.params;
    const deletedContract = await contracts.findOneAndDelete({ code: code });

    if (!deletedContract) {
      return res.status(404).json({ message: "Contract not found" });
    }

    // حذف آیتم‌های مرتبط با این قرارداد
    await orderprice.deleteMany({ code: code });

    res.status(200).json({
      message: "Contract and its items deleted successfully",
      deletedContract,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Delete Contract Item by ID
router.delete("/deleteItem/:name", async (req, res) => {
  try {
    const { name } = req.params;
    const deletedItem = await orderprice.findByIdAndDelete(name);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({
      message: "Item deleted successfully",
      deletedItem,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
