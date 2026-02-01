const mongoose = require(`mongoose`);

const DailyReportSchema = new mongoose.Schema({
  worksreports: String,
  usercode: Number,
  date: String,
  confirmed: Number,
});
const DailyReportModel = new mongoose.model("DailyReports", DailyReportSchema);
module.exports = DailyReportModel;
