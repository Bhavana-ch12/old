const express = require("express");

const router = express.Router();

const Course = require("../models/Course");

router.post("/addcourse", async(req,res)=>{

const course = new Course(req.body);

await course.save();

res.send("Course Added");

});

router.get("/courses", async(req,res)=>{

const courses = await Course.find();

res.json(courses);

});

module.exports = router;
