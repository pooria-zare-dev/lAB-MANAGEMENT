const mongoose = require(`mongoose`);
const UserSchema = new mongoose.Schema({
  username: String,
  name: String,
  lastname: String,
  password: String,
  phone: String,
  email: String,
  code: Number,
  role: String,
});
const UserModel = mongoose.model("users", UserSchema);
module.exports = UserModel;
