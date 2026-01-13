const router = require("express").Router();
const Instructor = require("../models/instructor");

router.get("/", (req, res) => {
  res.render("instructor.ejs");
});

router.post("/new", async (req, res) => {
  const instructor = await Instructor.create({ ...req.body });
  res.redirect("/instructors")
});

module.exports = router;
