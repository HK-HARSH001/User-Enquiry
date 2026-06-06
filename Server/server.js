let express= require("express")
let mongoose = require("mongoose")
const enquiryapp = require("./App/Router/Web/EnquiryRoute")

const cors = require("cors")

let dotenv = require("dotenv").config()

let app = express()

app.use(cors())

app.use(express.json())



// route

app.use("/api/website/enquiry",enquiryapp)










mongoose.connect(process.env.DBPORT).then(()=>{
  console.log("connected to db")
}).catch(()=>{
  console.log("NOT connected to db")
})

app.listen(process.env.PORT,()=>{
  console.log("Server started successfully")
})







