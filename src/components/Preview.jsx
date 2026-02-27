import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import { Typography } from '@mui/material';
function Preview() {
  return (
    <div>
      <div className="Flex-Coloumn"></div>
     <t variant = "subtitle1" align= 'center' component='h2'>
     <t variant = "subtitle1" align= 'center'></t>
    

      <div className='container-fluid d-flex'></div>
      <p>Summary</p>
      

      <divider>Education</divider>
      <Typography> Variant='h5' align='center' </Typography>


      <divider>Skills</divider>
        
        < stack spacing={2} direction= "row" sx= {{flexwrap: 'wrap', gap:"10px",padding:'10px'}} >
          <button></button>


     <div></div>

  )
}

export default Preview


{finish&& <div className='d-flex justify-content-end align-items-center'></div>}



//downloadresume
 

 constdownloadCV =async()=>{

  //to get screenshot
  const input=document.getElementById('result')
  const canvas=await html2canvas(input,{scale:2))
  const imgUrl=canvas.toDataUrl("image/png")


  //create pdf.
  const pdf = new jsPDF()
  const pdfWidth= pdf.Internal.pagesize.getwidth()
  const pdfHeight=pdf.internal.pagesize.getHeight()
  pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfWeight)
  pdf.save(resume.pdf)


//getDate

const localTimeandDate=new Date()
const timeStamp= `${localTimeandDate.toLocaleDateString()},${localTimeandDate.toLocaleDateString()}

//proceed to api call to add downloadhistory

try{ 
   
    const result =await addDownloadHoistoryAPI({...userInput,imgurl,timestamp})
    console.log(result)

}

  }catch (err) {
  
  console.log(err);
  
  }


  