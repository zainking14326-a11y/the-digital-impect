import react from 'react'
import './Home.css'
import picture from '../../assets/Home-Image.jpg'
import Services from '../services/Services'
import Navbar from '../navbar/Navbar'
import Aboutus from '../aboutus/Aboutus'
import Portfolio from '../portfolio/Portfolio'
import Contact from '../contact/Contact'
import Footer from '../footer/Footer'
const Home = () => {
  return (
    <>
      <main className='main'>
        <div className="img">
          <img src={picture} alt="This is Picture" width='500px' height="500px" />
        </div>
        <div className='mainf'>
          <h1 className='firstline'>We are full Services</h1>
          <h1 className='blueline'>Digital Marketing Agency</h1>
          <h2 className='blueline'>Welcome to the Digital Impacts</h2>
          <hr />
          <p>We partner with our clients with a team of professionals, we are able to provide <br />
           the best on our side. We strive to be leaders in digital marketing services worldwide <br /> 
            by revolutionizing the industry and setting new standards of professionalism and success.</p>
          <div >
            <button className='button1'>Message Us Now</button>
          </div>
        </div>
      </main>

      <Services />
      <Aboutus />
      <Portfolio/> 
      <Contact/>
      <Footer/>
    </>
  )
}

export default Home