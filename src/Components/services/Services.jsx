import { useState } from 'react'
import './Services.css'
import { CiSettings } from "react-icons/ci";
import { AiOutlineRocket } from "react-icons/ai";
import { PiFrameCornersThin } from "react-icons/pi";
import { PiNotePencil } from "react-icons/pi";
import { RiFlowerFill } from "react-icons/ri";
import realestate from "../../assets/Estate.jpg";
import education from '../../assets/Education.jpg';
import commerce from '../../assets/commerce.jpg';
import HOSPITALITY from '../../assets/Hospitality.jpg';
import healthcare from '../../assets/Health-care.jpg';
import fintech from '../../assets/Fintech.jpg';


const Services = () => {
    return (
        <>

            <div className='margin'>
                <center>
                    <h1>
                        We <span>Provide</span> The Best <br />
                        Services With <span> Our </span><br />
                        <span> Developers</span>
                    </h1>
                </center>
                <center>
                    <div className='cards-flex'>

                        <div className='card'>
                            <a href="" className='link-card'>
                                <center>
                                    <h1>Digital Marketing</h1>
                                    <span> <h1> <CiSettings /></h1> </span>
                                    <p>The <span> Digital Impacts </span> have <br />compiled a list of the
                                        best <br />digital marketing companies in <br /> the world.</p>
                                </center>
                            </a>
                        </div>


                        <div className='card1'>
                            <a href="" className='link-card'>
                                <center>
                                    <h1>Web Development</h1>
                                    <span> <h1><AiOutlineRocket /> </h1></span>
                                    <p>Web design services comprise <br /> the process of user
                                        interface <br /> <span>(UI)</span> and user experience <span>(UX)</span> <br />
                                        design of any web-based <br /> solution.</p>
                                </center>
                            </a>
                        </div>


                        <div className='card2'>
                            <a href="" className='link-card'>
                                <center>
                                    <h1>Graphic Designing</h1>
                                    <span><h1> <PiFrameCornersThin /> </h1></span>
                                    <p>Create visual concepts to <br />communicate ideas that <br />inspire and
                                        captivate <br /> consumers, creative thinking, <br />an aptitude towards art and
                                        <br /> design</p>
                                </center>
                            </a>
                        </div>

                    </div>
                </center>


                <center>
                    <div className='cards-flex'>

                        <div className='card3'>
                            <a href="" className='link-card'>
                                <center>
                                    <h1>Content Writter</h1>
                                    <span> <h1> <PiNotePencil /></h1> </span>
                                    <p>That <span>content </span> can include blog <br />posts,
                                        video or podcast scripts, <br /> ebooks or whitepapers,
                                        press <br /> releases, product category <br />descriptions, landing page or
                                        <br /> social media</p>
                                </center>
                            </a>
                        </div>


                        <div className='card4'>
                            <a href="" className='link-card'>
                                <center>
                                    <h1>SEO</h1>
                                    <span> <h1><RiFlowerFill /> </h1></span>
                                    <p>Help search engines find, <br /> crawl, and index your content <br />
                                        efficiently. The website can <br /> become
                                        easily findable, more <br /> relevant and popular towards <br /> user search querie.</p>
                                </center>
                            </a>
                        </div>

                    </div>
                </center>

                <center>
                    <h1>Industries We  <br />
                        <span>Work With</span></h1>
                    <p className='parag'>We work as a technology partner for various industries <br />
                        Our expertise can be applied to the specific demands <br />
                        and nuances in your industry</p>
                </center>
                <div className='REALESTATE'>
                    <div>
                        <img src={realestate} alt="" width={200} height={200} /><br />
                        <h4>REAL ESTATE</h4>
                    </div>
                    <div>
                        <img src={education} alt=""width={200} height={200}/>
                        <h4>EDUCATION</h4>
                    </div>
                    <div>
                        <img src={commerce} alt=""width={200} height={200}/>
                        <h4>COMMERCES</h4>
                    </div>
                </div>
                <div className='REALESTATE-two'>
                    <div>
                        <img src={HOSPITALITY} alt="" width={200} height={200} /><br />
                        <h4>HOSPITALITY</h4>
                    </div>
                    <div>
                        <img src={healthcare} alt=""width={200} height={200}/>
                        <h4>HEALTH CARE</h4>
                    </div>
                    <div>
                        <img src={fintech} alt=""width={200} height={200}/>
                        <h4>FINTECH</h4>
                    </div>
                </div>

            </div>


        </>
    )
}

export default Services
