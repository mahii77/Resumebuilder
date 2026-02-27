import React from 'react'


function History() {


 const gethistory=async()=>{
  
  try{

    const result = await getDownloadHistoryAPI()
    // console.log(result.data)
    SettHistory(result.data)
    
  }
 catch(err){
   console.log(err);
   


  }
    
  }

  const handleDelete=async(id)=>{
    try{
      const result =await deleteDownloadHistoryAPI(id)
      console.log(result);
      gethistory()
      
    }
  }
}catch (err){
  console.log(err);
}  

useEffect() 
getHistory()
}

 return (
  <div>
   
   <div>
   
   <h1 className="text-center mt-5">Download from History</h1>
   <Link to= ('/') style= ({marginTop:'-50px'}) classname = 'float-end-me-5'>BACK </Link>
   <Box component = "section" className = 'Container Field'
   <div className='row'>


    {history?.length>0?history.map(ImInsertTemplate,index)=>(div key={index} classname='col-md-4'>
    <Paper elevation=(3) sx={{my:5, p:5, textalign:'center'}}>
      <div className='btn- text-danger fs-4 ms-5'><Mddelete/></div> </button>
      </div>
    



   

   </div>


  </div>

 )
 





  










  return (
    <div>
      
    </div>
  )
}

export default History
