let mongoose = require("mongoose")


let scheme = mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true,
    
  },
  phone:{
    type:String,
    required:true
  },
  message:{
    type:String,
    required:true
  }
})


let conmodel = mongoose.model("enquiries",scheme)

module.exports = conmodel