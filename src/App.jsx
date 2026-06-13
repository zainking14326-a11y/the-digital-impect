import react from 'react'
import './App.css'
import './index.css'
import Navbar from './Components/navbar/Navbar'
import Homme from './Components/home/Home'
import Services from './Components/services/Services'
import Portfolio from './Components/portfolio/Portfolio'
import Contact from './Components/contact/Contact'
import Aboutus from './Components/aboutus/Aboutus'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/home/Home'
import Footer from './Components/footer/Footer'


function App() {
  return (
    <>
      <Navbar />
     <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/Services' element={<Services/>}/>
       <Route path='/Aboutus' element={<Aboutus/>}/>
       <Route path='/Portfolio' element={<Portfolio/>}/>
       {/* <Route path='/Footerr' element={<Footer/>}/> */}

     </Routes>
         </>
  )
}

export default App;
