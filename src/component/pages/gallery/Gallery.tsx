

import { Link } from "react-router-dom"
import banner15 from "../../../assets/image/banner15.jpg"
import banner16 from "../../../assets/image/banner16.jpg"
import banner17 from "../../../assets/image/banner17.jpg"
import banner18 from "../../../assets/image/banner18.jpg"
import banner19 from "../../../assets/image/banner19.jpg"
import banner20 from "../../../assets/image/banner20.jpg"
import banner21 from "../../../assets/image/banner21.jpg"
import banner22 from "../../../assets/image/banner22.jpg"
import banner23 from "../../../assets/image/banner23.jpg"


function Gallery() {
  return (
    <>
            <div className= "bg-black text-white">
            <div className=" align-items-center ">
                <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                    <li>
                        <Link to="/" className="nav-link px-2 link">
                            Home
                        </Link>
                    </li>
                    <li>
                    <Link to="/About" className="nav-link px-2 link">
                            About
                        </Link>
                    </li>

                    

                    <li>
                        <Link to="/Testimorial" className="nav-link px-2">
                            Testimorial
                        </Link>
                    </li>

                    <li>
                        <Link to="/Gallery" className="nav-link px-2">
                            Gallery
                        </Link>
                    </li>

                    <li>
                        <Link to="/Contact" className="nav-link px-2">
                            Contact
                        </Link>
                    </li>
                </ul>

                <div className="col-md-7 text-end">
                    <form className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3" role="search"></form>
                    
                </div>
            </div>
             <span className="highlights-eyebrow">Golden Moments</span>
      <h2>Sweet Memories</h2>
      <p className="highlights-subtext">
        Our Captured Moments
      </p>
    
      
    {/* <section className="py-5 text-center container">
        <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
                <h1 className="fw-light"></h1>
                <p className="lead ">
                   <p className="small-text">Sweet Memories </p>
                    <h1 className="gallery-page-head">Our Captured Moments</h1>
                </p>
                
            </div>
        </div>
    </section> */}
    <div className="album py-5 bg-black">
        <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner16} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title p-2"></h5>
                            
                            <div className="d-flex justify-content-between align-items-center">
                               
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner15} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title p-2"></h5>
                            
                            <div className="d-flex justify-content-between align-items-center">
                                
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner17} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title"></h5>
                            
                            <div className="d-flex justify-content-between align-items-center">
                                
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner18} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title "></h5>
                            
                            <div className="d-flex justify align-items-center">
                                
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner19} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title "></h5>
                            <p className="card-text"></p>
                            <div className="d-flex justify-content-between align-items-center">
                                
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner20} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title"></h5>
                            <p className="card-text"></p>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="btn-group">
                                    
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner21} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title "></h5>
                            <p className="card-text"></p>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="btn-group">
                                    
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner22} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title"></h5>
                            <p className="card-text"></p>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="btn-group">
                                    
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card shadow-sm">
                        <img src={banner23} className="card-img-top" alt=".." />
                        <div className="card-body">
                            <h5 className="card-title"></h5>
                            <div className="d-flex justify-content-between align-items-center">
                                
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            </div>
            <div className=" bg-black text-white">
            <ul className="nav flex-column">
                <li>Cup&Scoop, Pondicherry, Tamilnadu INDIA. Mobile: +91 7548807159</li>
                                </ul>
                </div>
        
    

    </>

  )

}
 

export default Gallery;

      
