import react from 'react';
import './contact.css'
import { IoMdCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";


const Contact = () => {
    return (
        <>
            <div>
                <div>
                    <center>
                        <h1>Feel Free To <span>Contact</span>  Us By Submitting <br />
                            <span>Form Or Contact Live Support</span></h1>
                    </center>
                </div>
                <div className='map-form'>
                    <div className="map-container">

                        <iframe
                            title="map"
                            src="https://www.google.com/maps/embed?pb=!1m18..."
                            width="500px"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"></iframe>

                    </div>
                    <div>
                        <div className='card-4'>
                            <a href="" className='link-card'>
                                {/* <center> */}
                                <div className='form'>
                                    <label>Name</label>
                                    <br />
                                    <input type="text" placeholder='Enter Your Name' /> <br />

                                    <label >SurName</label>
                                    <br />
                                    <input type="text" placeholder='Enter Your SurName' /> <br />
                                    <label>Email</label>
                                    <br />
                                    <input type="Email" placeholder='Enter Your Email' /> <br />
                                    <label>contact Number</label>
                                    <br />
                                    <input type="Number" placeholder='123-456-789' />
                                    <br />
                                    <button className='Submit'>Submit</button>
                                </div>

                                {/* </center> */}
                            </a>
                        </div>

                    </div>
                </div>
                <div className='call-mail'>
                    <div className='call-mail'>
                        <h1><IoMdCall /></h1>
                        <div className='gap'>
                            <h2>+447424997026</h2>
                            <h2>+447900190002</h2>
                        </div>
                    </div>
                    <div className='call-mail'>
                        <h1><MdEmail /></h1>
                        <div className='gap'>
                            <h2>info@thedigitalimpacts.com</h2>
                        </div>
                    </div>
                </div>

            </div>
            <div>
                
            </div>
        </>

    )
}

export default Contact
