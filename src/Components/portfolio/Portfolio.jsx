import { useState } from 'react'
import './portfolio.css'
import { TbAlignBoxLeftStretch } from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import { GiStarSkull } from "react-icons/gi";
import revive from '../../assets/Revive.jpg'
import skincare from '../../assets/Voeux.jpg'
import { SiWwe } from "react-icons/si";
import king from "../../assets/The-Kingz.jpg";
import Unifresh from "../../assets/Unifresh.jpg";




const Portfolio = () => {
  return (
    <>
      <div className='margin'>
        <h1>Projects We've Deliverd</h1>
        <p className='portfolio-para'>Over the past 10 years, we have designed and built a wide range of high-quality products from
          scratch. Our team has finished various web <br />and mobile apps related to various spheres including
          e-learning, healthcare,
          e-commerce, advertising, augmented reality, action sports, <br /> finance and sharing economy.</p>
      </div>

      <div className="portfolio">

        <div className="left-section">
          <span>
            <p >INDUSTRY</p>

            <h1>REVIVE</h1>

            <p>
              Revive Beauty Salon & Institute
            </p>

            <div className="services">

              <div className="service-card">
                <div className="service-icon"><h1><TbAlignBoxLeftStretch /></h1></div>
                <span>WEB DEVELOPMENT</span>
              </div>

              <div className="service-card">
                <div className="service-icon"><h1><TbAlignBoxLeftStretch /></h1></div>
                <span>QUALITY ASSURANCE</span>
              </div>

            </div>

            <div className="tech-icons">
              <h2><GiStarSkull /></h2>
              <h2><FaAws /></h2>
            </div>
          </span>
        </div>

        {/* <div className="right-section"> */}

        <div className="monitor">

          <div className="screen">

            <img
              src={revive} alt="Revive Website" className="screen-image" />

          </div>

        </div>

        {/* </div> */}

      </div>



      <div className="left-section1">

        <div className="portfolio1">
          <div className="monitor1">

            <div className="screen1">

              <img
                src={skincare} alt="Voeux Website" className="screen-image1" />

            </div>
            <span>
              <div className='industry'>
                <p >INDUSTRY</p>

                <h1>Voeux</h1>

                <p>
                  Natural Skin Care
                </p>

                <div className="services1">

                  <div className="service-card1">
                    <div className="service-icon1"><h1><TbAlignBoxLeftStretch /></h1></div>
                    <span>WEB DEVELOPMENT</span>
                  </div>

                  <div className="service-card1">
                    <div className="service-icon1"><h1><TbAlignBoxLeftStretch /></h1></div>
                    <span>QUALITY ASSURANCE</span>
                  </div>

                </div>

                <div className="tech-icons1">
                  <h2><SiWwe /></h2>
                  <h2><FaAws /></h2>
                </div>
              </div>
            </span>
          </div>
        </div>
      </div>



      <div className="portfolio">

        <div className="left-section">
          <span>
            <p >INDUSTRY</p>

            <h1>KINGZ</h1>

            <p>
              Ecommerce Website


            </p>

            <div className="services">

              <div className="service-card">
                <div className="service-icon"><h1><TbAlignBoxLeftStretch /></h1></div>
                <span>WEB DEVELOPMENT</span>
              </div>

              <div className="service-card">
                <div className="service-icon"><h1><TbAlignBoxLeftStretch /></h1></div>
                <span>QUALITY ASSURANCE</span>
              </div>

            </div>

            <div className="tech-icons">
              <h2><SiWwe /></h2>
              <h2><FaAws /></h2>
            </div>
          </span>
        </div>
        <div className="monitor">

          <div className="screen">

            <img
              src={king} alt="Revive Website" className="screen-image" />

          </div>
        </div>
      </div>


    
      <div className="left-section1">

        <div className="portfolio1">
          <div className="monitor1">

            <div className="screen1">

              <img
                src={Unifresh} alt="Voeux Website" className="screen-image1" />

            </div>
            <span>
              <div className='industry'>
                <p >INDUSTRY</p>

                <h1>Unifresh</h1>

                <p>
                  Fruit and Vegetable Retail Store
                </p>

                <div className="services1">

                  <div className="service-card1">
                    <div className="service-icon1"><h1><TbAlignBoxLeftStretch /></h1></div>
                    <span>WEB DEVELOPMENT</span>
                  </div>

                  <div className="service-card1">
                    <div className="service-icon1"><h1><TbAlignBoxLeftStretch /></h1></div>
                    <span>QUALITY ASSURANCE</span>
                  </div>

                </div>

                <div className="tech-icons1">
                  <h2><GiStarSkull /></h2>
                  <h2><FaAws /></h2>
                </div>
              </div>
            </span>
          </div>
        </div>
      </div>

    </>

  )
}


export default Portfolio