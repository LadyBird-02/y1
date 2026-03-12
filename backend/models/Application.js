const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
student_name:String,
company:String,
role:String,
status:String,
application_date:Date
});

module.exports = mongoose.model("Application",ApplicationSchema);