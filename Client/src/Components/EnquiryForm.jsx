import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import EnquiryList from './EnquiryList';


const EnquiryForm = () => {


  let [enquiryListdatas, setEnquiryLisst] = useState([])

  let[formData, setFormData] = useState({
    name:'',
    email:'',
    phone:'',
    message:'',
    id:""
  })

  let saveEnquiry = (e)=> {
      e.preventDefault()

      // let formData = {
      //   name:e.target.name.value,
      //   email:e.target.email.value,
      //   phone:e.target.phone.value,
      //   message:e.target.message.value
      // }
      
      console.log(formData)


      if(formData._id){

        axios.put(`http://localhost:3000/api/website/enquiry/enquiryupdateData${formData._id}`)
        .then(()=>{
          console.log("inserted in db from frontend")
        
        
        setFormData({
          name:'',
          email:'',
          phone:'',
          message:''
        })
        toast.success("enquiry Saved Successfully")
        console.log("hello")
       getAllList()
        }).catch(()=>{
        console.log("not inserted error from frontend ERROR")
      })

      } else{
        axios.post("http://localhost:3000/api/website/enquiry/enquirypost",formData).then(()=>{
        console.log("inserted in db from frontend")
        
        
        setFormData({
          name:'',
          email:'',
          phone:'',
          message:''
        })
        toast.success("enquiry Saved Successfully")
        console.log("hello")
       getAllList()
       
      }).catch(()=>{
        console.log("not inserted error from frontend ERROR")
      })
      }
  }  
    let getAllList= ()=>{
      axios.get("http://localhost:3000/api/website/enquiry/enquiryfind")
      .then((res)=>{
        setEnquiryLisst( res.data)
      })
    }

    let getData = (e)=>{
      let inputName = e.target.name // name, email, phone , msg
      let inputValue = e.target.value
      // shallow copy kiya form data ko jo bhi form data me pada hai vo yaha aa jayega
      let oldData = {...formData}
      oldData[inputName] = inputValue
      setFormData(oldData)
    }


    useEffect(()=>{
      getAllList()
      //alert("all")
    },[])
    

    


  return (
    <>
    
    <div className='h-150  w-110 border-2 bg-gray-200 ml-6'>
       <ToastContainer /> 
  

     


      <h1 className='p-7 text-center font-bold text-4xl'>Enquiry Form </h1>
      <form  onSubmit={saveEnquiry} >
            
          
        <label className='block text-sm font-medium text-black-700 pl-5 text-'>Name</label>
        <input type="text" placeholder='Enter Name' name='name' value={formData.name} onChange={getData} className='mt-1 block w-100 h-9 border-black-300 rounded-md shadow-sm focus:ring-indigo-600 focus:border-indigo-600 pl-5 ml-5 mb-6' />

        <label className='block text-sm font-medium text-black-700 pl-5 text-'>Email</label>
        <input type="text" placeholder='Enter Email' name='email' value={formData.email} onChange={getData} className='mt-1 block w-100 h-9 border-black-300 rounded-md shadow-sm focus:ring-indigo-600 focus:border-indigo-600 pl-5 ml-5 mb-6' />

        <label className='block text-sm font-medium text-black-700 pl-5 text-'>Phone</label>
        <input type="text" placeholder='Enter Phone' name='phone' value={formData.phone} onChange={getData} className='mt-1 block w-100 h-9 border-black-300 rounded-md shadow-sm focus:ring-indigo-600 focus:border-indigo-600 pl-5 ml-5 mb-6' />

        <label className='block text-sm font-medium text-black-700 pl-5 text-'>Message</label>
        <input type="text" placeholder="Enter Message" name='message' value={formData.message} onChange={getData} className='mt-1 block w-100 h-30 border-black-300 rounded-md shadow-sm focus:ring-indigo-600 focus:border-indigo-600 pl-5 ml-5 text-left p-0 mb-6' />


        <button className='bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 ml-4 w-100'>
          {formData._id? "Update" : "Save"}
          </button>
      </form>








    </div>

    <EnquiryList data={enquiryListdatas} getAllListData = {getAllList} setFormData = {setFormData} getData={getData}/>


    </>
  )
}

export default EnquiryForm