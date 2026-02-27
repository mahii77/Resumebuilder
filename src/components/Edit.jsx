import React, { useEffect, useState } from 'react'

import { FaEdit } from 'react-icons/fa'

 import Box from @mui/material/Box';

import Typography from '@mui/material/Typography';

import Modal from @mui/material/Modal';

import TextField from @mui/material/TextField';

 import Button from @mui/material/Buttonimport { ClassNames } from '@emotion/react';






function Edit({resumeId, setUpdateUser}) {

 // console.log(resumeId);

const[userInput,setUserInput]=useState({})



const style  = {

position: 'absolute',
top: '50%',
left: '50%',
transform: 'translate(-50%,-50%)',
width: 600,
maxHeight: "80vh",
overflowy: "auto",
bgcolor: 'background.paper',
border: '2px solid #000',
boxShadow: 24,
p: 4,
};
}
// model state

const [open, setOpen]= React.useState(false);
const handleOpen = () => setOpen(true);
const handleClose = () => setOpen(false);


//getEditResumeDetails

const getEditResumeDetails=async()=>{
    try{
        const result =await getAResumeApi(resumeid)
        console.log(result);
        
    }catch (err){
        console.log(err);
        
    }
}

useEffect(()=>{
   getEditResumeDetails()

},[])





return(
 <div>
 
 <button className='btn-primary fs-2' onClick={handleOpen}><FaEdit/></button>

<Modal
open={open}
onClose={handleClose}
aria-labelledby="modal-modal-title"
aria-describedby="modal-modal-description"
></Modal>

<Box sx={style} >
<Typography id="modal-modal-title" variant="h6" component="h2">
Edit Details
</Typography>
<Typography id="modal-modal-description" sx={{ mt: 2 }}>
<div>
<h3>Personal Details</h3>
<div className='d-flex row p-3'>
<TextField id="standard-basic" label="Full Name" variant="standard" value={userInput?.personalDetails?.name} />
<TextField id="standard-basic" label="Job Title" variant="standard" value={userInput?.personalDetails?.JobTitle}/>
<TextField id="standard-basic" label="Location" variant="standard" value={userInput?.personalDetails?.location}/>
</div>
</div>

<div></div>

<h3>Contact Details</h3>
<div className='d-flex row p-3'>
<TextField id="standard-basic" label="Email" variant="standard"/>
<TextField id="standard-basic" label="PhoneNumber" variant="standard"/>
<TextField id="standard-basic" label="Github Profile Link" variant="standard"/>




 
 </div>


)













<Button ClassNames