const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema({
company_name:String,
role:String,
min_cgpa:Number,
package:String

});

module.exports = mongoose.model("Company",CompanySchema);