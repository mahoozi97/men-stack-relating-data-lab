const router = require("express").Router();
const Course = require("../models/course");
const Instructor = require("../models/instructor");

router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor");
  const instructors = await Instructor.find();
  res.render("courses.ejs", { courses, instructors });
});

// add course
router.post("/new", async (req, res) => {
  const course = await Course.create({ ...req.body });
  res.redirect("/courses");
});

// new review
router.post("/new-review/:courseId", async (req, res) => {
  console.log(req.body)
  const foundCourse = await Course.findById(req.params.courseId);
  foundCourse.reviews.push(req.body);
  foundCourse.save();
  res.redirect("/courses");
});

module.exports = router;
