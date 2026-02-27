import { Route, Routes, } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Landingpages from './pages/Landingpages'
import Resume from './pages/Resume'
import Footer from './components/Footer'
import History from './pages/History'
import Form from './pages/Form'





function App() {


  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpages/>}/>
      <Route path='resume-generator' element={<Resume/>}/>
      <Route path='form' element={<Form/>}/>
      <Route path='history' element={<History/>}/>
    </Routes>
    <Footer/>

  </>
  )
}

export default App