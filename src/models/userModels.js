const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  password: String,
  role: String
});

const User = mongoose.model("User2", userSchema);
module.exports = User;
