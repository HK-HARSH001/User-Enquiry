const conmodel = require("../../Model/UserEnquiry")


let enquiryinsert = (req,res)=>{
  let {name,email,phone,message} = req.body;

  let enquiries = new conmodel({
    name:name,
    email:email,
    phone:phone,
    message:message
  })

  enquiries.save().then(()=>{
    console.log("saved successfully")
  })
res.send("inserted successfully ")

}

let enquirylistInsert = async (req,res)=>{
  let datalist = await conmodel.find();

  //console.log(datalist)

  res.send({status:1,enquirylists:datalist})
}


let enquiryDel = async (req,res)=>{

  let enId = req.params.id;

  let deleteid = await conmodel.deleteOne({_id:enId})

  res.send("deleted successfully")
}

let enquiryEdit = async(req,res)=>{

  let editId = await req.params.id;

  let edits = await conmodel.findOne({_id:editId})

  res.send( {status:1,enquiryData:edits})
}

let enquiryUpdate = async(req,res)=>{
  let objId = req.params.id;

  let updateObj = new conmodel({
    name:name,
    email:email,
    phone:phone,
    message:message
  })

  let updateequires = await conmodel.updateOne({_id:objId},updateObj)

  res.send({status:1,updateenquires:updateequires})
}



module.exports = {enquiryinsert, enquirylistInsert, enquiryDel, enquiryEdit, enquiryUpdate}