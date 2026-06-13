import react from 'react';
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { PiTwitterLogoLight } from "react-icons/pi";

import './footer.css'



const Footer = () => {
    return (
        <>
            <div>
                <div className='Footer'>

                    <hr className='hr-line' />
                    <h1 className='Together'>Let’s Work Together</h1>
                    <p className='Footer-paga'>
                        Driving your business forward with strong marketing strategies <br />
                        Get a free consultation to make this happen!
                        Connect
                    </p>
                    <div >
                        <button className='connect'>Connect</button>
                    </div>
                </div>

                <div className='aside-main'>
                    <div className='aside'>
                        <aside>
                            <h3>COMPANY</h3>
                            <div>

                                <ul className='Footer-ul'>
                                    <div className='Footer-li'>
                                    <li><a href=""className='Footer-a'>About Us</a></li>
                                    <li><a href=""className='Footer-a'>Why Choose Us</a></li>
                                    <li><a href=""className='Footer-a'>Team</a></li>
                                    <li><a href=""className='Footer-a'>Pricing & Plans</a></li>
                                    <li><a href=""className='Footer-a'>Contacts</a></li>
                                    <li><a href=""className='Footer-a'>Investors</a></li>
                                    </div>
                                </ul>
                            </div>
                        </aside>
                        <aside>
                            <div>
                                <h3>SERVICES</h3>
                                <ul className='Footer-ul'>
                                    <div className='Footer-li'>
                                    <li><a href="" className='Footer-a'>Web Design & Development</a></li>
                                    <li><a href=""className='Footer-a'>Why Choose Us</a></li>
                                    <li><a href=""className='Footer-a'>Specialized SEO Services</a></li>
                                    <li><a href=""className='Footer-a'>Specialized Social Services</a></li>
                                    <li><a href=""className='Footer-a'>Specialized Graphics Services</a></li>
                                    <li><a href=""className='Footer-a'>Investors</a></li>
                                    </div>
                                </ul>
                            </div>
                        </aside>
                        <aside>
                            <div>
                                <h3>RESOURCES</h3>
                                <ul className='Footer-ul'>
                                    <div className='Footer-li'>
                                    <li><a href=""className='Footer-a'>Portfolio</a></li>
                                    <li><a href=""className='Footer-a'>Terms of Services</a></li>
                                    <li><a href=""className='Footer-a'>Help & FAQ</a></li>
                                    <li><a href=""className='Footer-a'>Contact Us</a></li>
                                    <li><a href=""className='Footer-a'>Site map</a></li>
                                    <li><a href=""className='Footer-a'>Investors</a></li>
                                    </div>
                                </ul>
                                <div>
                                    <h4 className='Follow'>Follow Us</h4>
                                    <div className='Footer-logo'>
                                    <div> <a href=""className='Footer-a'><CiFacebook /></a></div>
                                    <div><a href=""className='Footer-a'><FaInstagram /></a></div>
                                    <div><a href=""className='Footer-a'><FaTiktok /></a></div>
                                    <div><a href=""className='Footer-a'><PiTwitterLogoLight /> </a></div>
                                    </div> 
                                </div>
                            </div>
                        </aside>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Footer
