const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const courseRoutes = require("./controllers/course.route");
const instructorRoutes = require("./controllers/instructor.route");

require("dotenv").config();
const PORT = process.env.PORT;
const MONGODB_URL = process.env.MONGODB_URL;

const app = express();
app.use(express.static("public"));
// Middleware to parse URL-encoded form data from POST requests.
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

const connectToDB = async () => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("✅ MongoDB connection successful");
  } catch (error) {
    console.log("❌ MongoDB connection error:", error);
  }
};
connectToDB();

app.use("/courses", courseRoutes);
app.use("/instructors", instructorRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🔥`);
});
