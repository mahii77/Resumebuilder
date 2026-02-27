import React from 'react'
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import  TextField  from '@mui/material/TextField';


function Steps({userinput,setUserInput}) {
console.log(userinput);

  //stepper steps

const steps = ['Basic information', 'Contact Details Optional', 'Education Details','Work Experience','Skills and Certifications','Review & Submit'];

//state
   const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());


  //step optional
const isStepOptional = (step) => {
    return step === 1;
  };
//step skipped
  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };


  //render StepContent
  const renderStepContent = (step) => {
    switch (step) {
    case 0: return (
      <div>
      <h3>Personal Details</h3>
     <div className='d-flex row p-3'>
     
      <TextField onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,name:e.target.value}})} id="standard-basic" label="Full name" variant="standard" value={userinput.personalDetails.name} />
      <TextField id="standard-basic" label="Job Title" variant="standard" onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,jobTitle:e.target.value}})} value={userinput.personalDetails.jobTitle}/>
      <TextField id="standard-basic" label="Location" variant="standard"onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,location:e.target.value}})} value={userinput.personalDetails.location}/>
     
     
     
     </div>      
      
      </div>
    )
    
    case1: return (
    <div>
    <h3>Contact Details</h3>
    <div className='d-flex row p-3'>

      <TextField id="Standard-basic" label="email" variant="Standard"     onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,email:e.target.value}})} value={userinput.personalDetails.email}/>
      <TextField id="Standard-basic" label="phone" variant="Standard"     onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,phone:e.target.value}})} value={userinput.personalDetails.phone}/>
      <TextField id="standard-basic" label="github" variant="standard"    onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,github:e.target.value}})} value={userinput.personalDetails.github}/>
      <TextField id="Standard-basic" label="linkedIn" variant="Standard"  onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,linkedin:e.target.value}})} value={userinput.personalDetails.linkedin}/>
      <TextField id="Standard-basic" label="portfolio" variant="Standard" onChange={e=>setUserInput({...userinput,personalDetails:{...userinput.personalDetails,portfolio:e.target.value}})} value={userinput.personalDetails.portfolio} />
     
    </div>
    </div>
    )

 case 2 : return (
    <div>
    <h3>Education Details</h3>
    <div className='d-flex row p-3'>

      <TextField id="Standard-basic" label="course " variant="Standard" onChange={e=>setUserInput({...userinput,educationDetails:{...userinput.educationDetails,course:e.target.value}})}  value={userinput.educationDetails.course}/>
      <TextField id="Standard-basic" label="college " variant="Standard"onChange={e=>setUserInput({...userinput,educationDetails:{...userinput.educationDetails,college:e.target.value}})} value={userinput.educationDetails.college}/>
      <TextField id="standard-basic" label="university" variant="standard"onChange={e=>setUserInput({...userinput,educationDetails:{...userinput.educationDetails,university:e.target.value}})} value={userinput.educationDetails.university}/>
      <TextField id="Standard-basic" label="year " variant="Standard" onChange={e=>setUserInput({...userinput,educationDetails:{...userinput.educationDetails,year:e.target.value}})} value={userinput.educationDetails.year}/> 
     
    </div>
    </div>



    )


 case 3 : return (
    <div>
    <h3>Professional Details</h3>
    <div className='d-flex row p-3'>

      <TextField id="Standard-basic" label="Job or internship" variant="Standard" onChange={e=>setUserInput({...userinput,experience:{...userinput.experience,job:e.target.value}})}value={userinput.experience.job} />
      <TextField id="Standard-basic" label="company " variant="Standard"onChange={e=>setUserInput({...userinput,experience:{...userinput.experience,company:e.target.value}})} value={userinput.experience.company} />
      <TextField id="standard-basic" label="location" variant="standard"onChange={e=>setUserInput({...userinput,experience:{...userinput.experiences,joblocation:e.target.value}})} value={userinput.experience.joblocation} />
      <TextField id="Standard-basic" label="duration " variant="Standard" onChange={e=>setUserInput({...userinput,experience:{...userinput.experience,duration:e.target.value}})}/> value={userinput.experience.duration}
     
    </div>
    </div>
  )

case 4: return (

  <div>
   <h3>Skills</h3>
   <Box sx={{width:'100%'}}>
   <Stack spacing = {2}>
   <input type="text" className='form-contro;' placeholder='add skills' />
   <Button className='me-3' variant="text" sx={{maxWidth:'40px'}}>Add</Button>
   </Stack>
   <div>
   <h5>Suggestions :</h5>
   <div className="d-flex flex-wrap justify-content-between">
   {suggestionSkiils.map(userSkill=> (
    <Button variant="outlined">{userSkill}></Button>
   ))}
 </div>
 </div>

<div>
  
  <h5> Added Skills : </h5>
  <div className="d-flex justify-content-between">
  <span className='btn btn-primary d-flex align-items-center justify-content-center'>Skill <button className='btn text-light'>X</button></span>
  </div>
</div>
</Box>
  </div>

)

case 5: return(

  <div>
 <h3>Professional Summary</h3>
 <div className='d-flex row p-3 flex-wrap'> 
 <TextField 
 
  onChange={e=>setUserInput({...userinput,summary:e.target.value })}
  value={userinput.summary}
 id="standard-multiline-static"
 label="Write a Short Summary of Yourself"
 multiline
 rows={4}
 defaultValue="Eg : I'm a Passionate Full-stack developer with hands on experience in React,node...."
 variant="standard"
  />
  </div>
</div>

)