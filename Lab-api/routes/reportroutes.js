const express = require("express");
const router = express.Router();
const DailyReport = require("../Models/DailyReportmodel");
const filterByReference = require("../Functions/FilterByRefrence");
const isDateBetween = require("../Functions/isDateBetween");
const QueryToData = require("../Functions/DataQueryToData");
const WorkPriceList = require("../Models/WorksPriceList");
const SingleWorkPrice = require("../Models/SingleWorkModel");
router.put("/update", async (req, res) => {
  try {
    const { date, usercode, worksreports } = req.body;

    // 1. پیدا کردن گزارش موجود
    const existingReport = await DailyReport.findOne({ date, usercode });

    // 2. اگر گزارش وجود نداشت
    if (!existingReport) {
      return res.status(404).json({
        success: false,
        message: "گزارشی با این تاریخ و کد کاربر یافت نشد",
      });
    }

    // 3. اگر گزارش تایید شده بود (confirmed=1)
    if (existingReport.confirmed === 1) {
      return res.status(400).json({
        success: false,
        message: "این گزارش قبلاً تایید شده و قابل ویرایش نیست",
      });
    }

    // 4. اگر confirmed=0 بود، آپدیت شود
    const updatedReport = await DailyReport.findOneAndUpdate(
      { date, usercode },
      { worksreports }, // فقط فیلد worksreports آپدیت می‌شود
      { new: true } // برای برگشت سند آپدیت‌شده
    );

    res.status(200).json({
      success: true,
      message: "گزارش با موفقیت آپدیت شد",
      data: updatedReport,
    });
  } catch (error) {
    console.error("خطا در آپدیت گزارش:", error);
    res.status(500).json({
      success: false,
      message: "خطا در آپدیت گزارش",
      error: error.message,
    });
  }
});
// Create New Report
router.post("/new", async (req, res) => {
  try {
    console.log("دریافت داده:", req.body);

    const newReport = new DailyReport({
      ...req.body,
      confirmed: 0,
    });

    const savedReport = await newReport.save();

    res.status(201).json({
      success: true,
      message: "گزارش با موفقیت ثبت شد",
      data: savedReport,
    });
  } catch (error) {
    console.error("خطا در ثبت گزارش:", error);
    res.status(500).json({
      success: false,
      message: "خطا در ثبت گزارش",
      error: error.message,
    });
  }
});
router.put("/confirm/:code", async (req, res) => {
  try {
    const UpdateReport = await DailyReport.findOneAndUpdate(
      { code: req.params.code },
      { confirmed: 1 },
      { new: true }
    );
    res.status(201).send("Report Confirmed successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
// Get Reports by UserCode
router.get("/user/:usercode", async (req, res) => {
  try {
    const { usercode } = req.params;
    let reports = await DailyReport.find(
      { usercode: usercode },
      { _id: 0, __v: 0 }
    );

    if (reports.length === 0) {
      return res.status(404).json({
        message: "No reports found for this user",
        success: false,
      });
    }

    // اعمال فیلتر تاریخ اگر وجود داشت
    if (req.query.dateFilter) {
      const { dateField, startDate, endDate } = JSON.parse(
        req.query.dateFilter
      );

      reports = reports.filter((report) => {
        // بررسی وجود فیلد تاریخ در گزارش
        if (!report[dateField]) return false;
        return isDateBetween(report[dateField], startDate, endDate);
      });
    }
    const newReports = reports.map((report) => {
      return {
        ...report._doc, // استفاده از _doc برای گرفتن داده‌های خالص
        worksreports: QueryToData(report.worksreports),
      };
    });
    console.log(newReports);
    res.status(200).json(newReports);
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
});
router.get("/GetFullMonthReport", async (req, res) => {
  try {
    console.log(req.query);
    const { Year, Month, UserCode } = req.query;
    let AllUsersReports = await DailyReport.find(
      { usercode: UserCode },
      { _id: 0, __v: 0 }
    );
    const FilteredUSerReports = AllUsersReports.filter(
      (item) =>
        (Number(item.date.split("/")[0]) === Number(Year)) &
        (Number(item.date.split("/")[1]) === Number(Month))
    );
    const FixedUserReports = FilteredUSerReports.map((item) => {
      return { ...item._doc, worksreports: QueryToData(item.worksreports) };
    });
    res.status(200).json(FixedUserReports);
  } catch (err) {
    res.status(500).json(err.message);
  }
});
router.get("/CalculateUser", async (req, res) => {
  try {
    const { Year, Month, UserCode } = req.query;
    let AllUsersReports = await DailyReport.find(
      { usercode: UserCode },
      { _id: 0, __v: 0 }
    );
    const FilteredUSerReports = AllUsersReports.filter(
      (item) =>
        (Number(item.date.split("/")[0]) === Number(Year)) &
        (Number(item.date.split("/")[1]) === Number(Month))
    );
    const FixedUserReports = FilteredUSerReports.map((item) => {
      return { ...item._doc, worksreports: QueryToData(item.worksreports) };
    });
    const RelatedPriceList = await WorkPriceList.find({}, { _id: 0 });
    const RelatedPriceListCode = RelatedPriceList.filter((item) =>
      isDateBetween(`${Year}/${Month}/2`, item.startdate, item.enddate)
    );
    const RelatedItems = await SingleWorkPrice.find(
      {
        relatedlistcode: RelatedPriceListCode[0].listcode,
      },
      { _id: 0, relatedlistcode: 0 }
    );
    let FullMonthReport = {};
    FixedUserReports.forEach((item) => {
      const worksreports = item.worksreports;

      for (const [key, value] of Object.entries(worksreports)) {
        if (FullMonthReport[key]) {
          FullMonthReport[key] += value;
        } else {
          FullMonthReport[key] = value;
        }
      }
    });
    const priceMap = {};
    RelatedItems.forEach((item) => {
      priceMap[item.name] = item.price;
    });

    const FinalObject = {
      items: {},
      total: 0,
    };

    // محاسبه هزینه هر آیتم
    for (const [itemName, quantity] of Object.entries(FullMonthReport)) {
      const price = priceMap[itemName];
      if (price !== undefined) {
        const itemTotal = quantity * price;
        FinalObject.items[itemName] = {
          quantity: quantity,
          unitPrice: price,
          total: itemTotal,
        };
        FinalObject.total += itemTotal;
      }
    }
    res.status(200).json(FinalObject);
  } catch (err) {
    res.status(500).json(err.message);
  }
});
module.exports = router;
