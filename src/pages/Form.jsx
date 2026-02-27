import React from 'react'
import stepes from '../components/Steps'
import Preview from '../components/Preview'
import React, { useState } from 'react'

function Form() {

    const[userInput,setUserInput]=useState({
    personalDetails:{
    name:"",
    jobTitle:"",
    location:"",
    email:"",
    phone:"",
    github:"",
    linkedin:"",
    portfolio:"",
    },
   educationDetails:{
    course:"",
    college:"",
    university:"",
    year:"",
   },
 experience:{
  job:"",
  company:"",
  joblocation:"",
  duration:"",
 },
  skills:[],
  summary:""
    
  
}

function Steps(( userInput,setUserInput,))



return (
<div>
<div className="row p-5">

{/* <div className="row">
  <div classname="col-3"></div>
  <div classname="col-8">
  <Preview/>
  </div>
  <div className="col-1"></div>
  </div> */}


<div className='row p-5'>
<div className="col-6">
 <Steps userInput= {userInput} setUserInput={setUserInput}/>
</div>
<div className="col-6">
<Preview />
</div>
</div>
</div>
</div>


</div>
