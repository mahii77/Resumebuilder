// dimport React from 'react'
// import './landingpage.css';

// function Landingpages() {
//   return (
//     <>
//       <section id='bg1'>...
//         </section>
//         <section></section>
//       <div className="p-5">
//       <div className="col-12 col-md-4"></div>
//       <div className='col-12 col-md-4 box py-5 border rounded mt-5 text-center">



//       </div>



//       </section>



//     </div>  
//     </div>
//   )
// }

// export default Landingpages

import React from 'react'
import './landingpage.css';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';

function Landingpage() {
  return (
    <div>
      <section id='bg1'>
        <div className='row pt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 box py-5 border rounded mt-5 text-center'>
            <h3>Designed to get hired.</h3>
            <h4>your skill, your story, your next job -all in one.</h4>
            <Link to={"/resume-generator"}>
              <Button variant="contained" disableElevation>
                Make Your Resume
              </Button>
            </Link>
          </div>
          <div className='col-12 col-md-4'></div>
        </div>
      </section>

<section>
  <div className='row p-5'>
    <h3 className='text-center my-3'> Testimony</h3>
<div className='col-12 col-md-6'></div>
<div className="col-12 col- md-6"></div>
  </div>

  <div className="col-12 col-md-6"></div>
  <div className="row"></div>
</section>

    </div>

  )
}

export default Landingpage


