const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: String,
  contactinfo: String,
  status: String
});

const Customer = mongoose.model("Customer2", customerSchema);
module.exports = Customer;
