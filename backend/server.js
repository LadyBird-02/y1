const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Student = require("./models/Student");
const Company = require("./models/Company");
const Application = require("./models/Application");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://123ad0006_db_user:12345@cluster0.yjho4uj.mongodb.net/fsd_exam_database?retryWrites=true&w=majority")
.then(()=>console.log("MongoDB Connected"));

/* STUDENT REGISTER */

app.post("/student/register", async(req,res)=>{

const student = new Student(req.body);
await student.save();

res.json({message:"Student Registered"});

});


/* STUDENT LOGIN */

app.post("/student/login", async(req,res)=>{

const {roll_no,password} = req.body;

const student = await Student.findOne({roll_no,password});

if(student)
res.json({message:"Login Success"});
else
res.json({message:"Invalid Login"});

});


/* ADMIN LOGIN */

app.post("/admin/login",(req,res)=>{

const {username,password} = req.body;

if(username==="admin" && password==="admin123")
res.json({message:"Admin Login Success"});
else
res.json({message:"Invalid Admin Login"});

});


/* ADMIN ADD COMPANY */

app.post("/addCompany", async(req,res)=>{

const company = new Company(req.body);

await company.save();

res.json({message:"Company Added"});

});


/* VIEW COMPANIES (STUDENT) */

app.get("/companies", async(req,res)=>{

const companies = await Company.find();

res.json(companies);

});


/* APPLY JOB */

app.post("/apply", async(req,res)=>{

const application = new Application({

student_name:req.body.student_name,
company:req.body.company,
role:req.body.role,
status:"Applied",
application_date:new Date()

});

await application.save();

res.json({message:"Applied Successfully"});

});


/* ADMIN VIEW APPLICATIONS */

app.get("/applications", async(req,res)=>{

const apps = await Application.find();

res.json(apps);

});


app.listen(5000,()=>console.log("Server Running"));