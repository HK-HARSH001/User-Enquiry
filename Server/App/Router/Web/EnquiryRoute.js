let express = require("express")
const { enquiryinsert, enquirylistInsert, enquiryDel, enquiryEdit, enquiryUpdate } = require("../../Controller/web/enquirycontroller")


let enquiryapp = express.Router()


enquiryapp.post("/enquirypost",enquiryinsert)

enquiryapp.get("/enquiryfind",enquirylistInsert)

enquiryapp.delete("/enquirydelete/:id",enquiryDel)

enquiryapp.get("/enquiryupdate/:id",enquiryEdit)

enquiryapp.put("/enquiry/updateData/:id",enquiryUpdate)

module.exports = enquiryapp

