const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({

C_title: String,

C_description: String,

C_price: String

});

module.exports = mongoose.model("Course", CourseSchema);
