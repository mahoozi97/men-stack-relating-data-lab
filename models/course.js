const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
  },
  raiting: {
    type: Number,
    min: 1,
    max: 5,
  },
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  price: Number,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Instructor",
  },
  reviews: [reviewSchema],
});

const Course = mongoose.model("Course", courseSchema);
module.exports = Course ;
