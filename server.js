const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { connectDB } = require("./config/db");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());
connectDB();

// Import routes
const userRouter = require("./src/routes/userRoute");
const customerRouter = require("./src/routes/customerRoute");
const caseRouter = require("./src/routes/caseRoute");

// Use routes
app.use("/api/users", userRouter);
app.use("/api/customers", customerRouter);
app.use("/api/cases", caseRouter);

const PORT = 2000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
