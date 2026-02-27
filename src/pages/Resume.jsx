import React from 'react'
import { IoDocumentText } from "react-icons/io5";
import { HiDocumentCheck } from "react-icons/hi2";
import Button from '@mui/material/Button';
function Resume() {
  return (
    <div> 
    <div className="row my-5 d-flex justify-content-evenly text-center">
    <h3 className='text-center my-5'>Create a Job Winning Resume in 5 Minutes</h3>
    <div className="col-4 border shadow p-5 text-center">...</div>
    <IoDocumentText />
    <h4>Add yourr information</h4>
    <p>Add pre-written examples in each section</p>
    <h5>Step 1</h5>
    <div className="col-4 border shadow p-5 text-center"></div>
    <HiDocumentCheck />
    <h4>Download your resume</h4>
    <p>Download and start applying</p>
    <h5>Step 2</h5>
     </div>
     <Link to={t/form}>
     <Button color="secondary">Secondary</Button>
     
     ....</Link>

    


    

    
      
    </div>
    

    //add resume

   const handleaddresume=()=>{
   const (name,jobtitle,location)=user.input.personaldetails

   if(name && Jobtitle && Location){
    alert("Proceed to api call")
    try

    //proceed to apicall

   const result = await AddresumeAPi(userInput)
   console.log(result);

   }catch(err)
   
   



   }else{

    alert()
   }
   }



   

export default Resume
