import react from 'react'
import './navbar.css'
import digital from '../../assets/digital.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <nav className='navbar1'>
        <span>
          <a href=""><img src={digital} alt="Digital" width='130px' height='120px' /></a>
        
        </span>
        <div >
          <ul>
            <li><Link to="/" className='a'>Home</Link></li>
            <li><Link to="/services" className='a'>Services</Link></li>
            <li><Link to="/about Us" className='a'>About Us</Link></li>
            <li><Link to="/portFolio" className='a'>PortFolio</Link></li>
          </ul>
        </div>
        <button className='button'>Contact Us </button>
      </nav>
    </>
  )
}

export default Navbar