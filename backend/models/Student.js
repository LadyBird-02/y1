const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
name:String,
roll_no:String,
department:String,
cgpa:Number,
skills:String,
password:String
});

module.exports = mongoose.model("Student",StudentSchema);