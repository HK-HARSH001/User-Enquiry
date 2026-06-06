import React from 'react'
import EnquiryForm from './Components/EnquiryForm'
import EnquiryList from './Components/EnquiryList'

const App = () => {
  return (
    <>
    <div className='bg-pink-400 text-5xl h-40 text-center mt-2 p-12  font-bold '>User Enquiry</div>

    <div className=' h-150 flex justify-self-start align-baseline mt-5'>
      <EnquiryForm/>
      {/* <EnquiryList/> */}
    </div>
      
    




    </>
  )
}

export default App


