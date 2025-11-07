const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema({
  customerid: String,
  assignedto: String,
  priority: String,
  status: String,
  createdat: String
});

const Cases = mongoose.model("Cases", caseSchema);
module.exports = Cases;
