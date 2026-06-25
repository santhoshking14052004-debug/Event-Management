
import banner6 from "../../assets/image/banner6.webp"
import banner7 from "../../assets/image/banner7.webp"
import banner5 from "../../assets/image/banner5.webp"
import banner8 from "../../assets/image/banner8.webp"
import banner9 from "../../assets/image/banner9.webp"
import banner10 from "../../assets/image/banner10.webp"
import banner3 from "../../assets/image/banner3.jpg" 
import banner2 from "../../assets/image/banner2.jpg"
import banner1 from "../../assets/image/banner1.avif"
import "./Heroes.css"

function Heroes(){
    return(
      
       <>
       <section>
        {/* <span className="highlights-eyebrow">Training Highlights</span>
      <h2>See Our Players in Action</h2>
      <p className="highlights-subtext">
        A glimpse into the drills, match practice and mentoring that shape
        every BroCode cricketer.
      </p> */}
      
       <div id="myCarousel" className="carousel slide mb-6" data-bs-ride="carousel">
    <div className="carousel-indicators ">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="" aria-label="Slide 1"></button>
        <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
            className="active"
            aria-current="true"
        ></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3" className=""></button>
    </div>
    <div className="carousel-inner ">
        <div className="carousel-item">
    <img
        src={banner3}
        className="d-block w-100"
        alt="Cup&Scoop Event"/>
    
            <div className="container">
                <div className="carousel-caption text-start">
                    
                    <p className="opacity-75">
                        
                    </p>
                    
                </div>
            </div>
        </div>
        <div className="carousel-item active">
            <img
        src={banner2}
        className="d-block w-100"
        alt="Cup&Scoop Event"/>
        
    
                <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
            
            <div className="container">
                <div className="carousel-caption">
                    
                </div>
            </div>
        </div>
        <div className="carousel-item">
            <img
        src={banner1}
        className="d-block w-100"
        alt="Cup&Scoop Event"
        
    />
                <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
            
            <div className="container">
                <div className="carousel-caption text-end">
                    
                </div>
            </div>
        </div>
    </div>
    <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span> <span className="visually-hidden">Next</span>
    </button>
</div>
            
         <span className="highlights-eyebrow">Golden Moments</span>
      <h2>Making Every Event Extraordinary</h2>
      <p className="highlights-subtext">
        From weddings to corporate events, we turn your vision into extraordinary experiences.
      </p>



<div className="container marketing">
    
    
    <div className="row ">
        <div className="col-lg-4 mt-4">           
  <img src={banner6} className="card-img-top " alt=".."/>
  <div className="card-body">
    <h5 className="card-title p-2"> Puberty Function</h5>
    <p className="card-text">It publicly honors a young girl's transition into womanhood, removing menstrual stigma while strengthening community and family bonds</p>
    
  </div>
</div>
            
        
        <div className="col-lg-4 mt-4">
           
  <img src={banner7}className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title p-2">Engagement Ceremony</h5>
    <p className="card-text">Engagement ceremony content spans everything from invitations and ring exchange scripts to digital photo captions and speeches</p>
    
  </div>
</div> 
           
        
        <div className="col-lg-4 mt-4">
        
  <img src={banner5} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title p-2">Wedding Planning & Management</h5>
    <p className="card-text">Event management is the professional process of planning, coordinating, and executing both social and corporate events.</p>
    
  </div>
</div>
        
    </div>
    
    
    <hr className="featurette-divider" />
    <div className="row featurette">
        <div className="col-md-7">
            <h2 className="featurette-heading fw-normal">
            </h2>
            <h5 className="card-title p-2">Engagement Ceremony</h5>
            <p className="card-text"> we create engagement ceremonies that balance elegance with the same time execution. In the decor and catering, to the entertainment and photography, these events meet the needs of the couple.</p>
        </div>
        <div className="col-md-5 mt-4">
            
  <img src={banner8}className="card-img-top" alt="..."/>
  <div className="card-body">
    {/* <h5 className="card-title p-2">Engagement Ceremony</h5>
    <p className="card-text"> we create engagement ceremonies that balance elegance with the same time execution. In the decor and catering, to the entertainment and photography, these events meet the needs of the couple.</p> */}
    
  </div>
</div>
    </div>
    <hr className="featurette-divider" />
    <div className="row featurette">
        <div className="col-md-7 order-md-2">
            <h2 className="featurette-heading fw-normal lh-1">
                </h2>
                <h5 className="card-title p-2">Birthday Parties for kids & Adults</h5>
                <p className="lead">
                From interactive games and entertainment for the kids to the adults, we do everything professionally. Our team ensures spontaneous coordination, creative ideas, and proper execution. <span className="text-body-secondary"></span>
                </p>
            
        </div>
        <div className="col-md-5 order-md-1 ">
         
  <img src={banner9} className="card-img-top" alt="..."/>
  <div className="card-body">
    {/* <h5 className="card-title p-2">Birthday Parties for kids & Adults</h5>
    <p className="card-text"> From interactive games and entertainment for the kids to the adults, we do everything professionally. Our team ensures spontaneous coordination, creative ideas, and proper execution. </p> */}
    
  </div>
</div>
    </div>
    <hr className="featurette-divider" />
    <div className="row featurette">
        <div className="col-md-7">
            <h2 className="featurette-heading fw-normal lh-1">
            </h2>
            <h5 className="card-title p-2">Anniversary Celebrations</h5>
           <p className="card-text">If you are organizing a large anniversary party for yourself or your parents, local professionals can help manage everything from stage fireworks to catering.</p>
        </div>
        <div className="col-md-5">
            
  <img src={banner10} className="card-img-top" alt="..."/>
  <div className="card-body">
    {/* <h5 className="card-title p-2">Anniversary Celebrations</h5>
    <p className="card-text">If you are organizing a large anniversary party for yourself or your parents, local professionals can help manage everything from stage fireworks to catering.</p> */}
    
  </div>
</div>
    </div>
    <hr className="featurette-divider" />
  
</div>

 </section>
  
        </>
    )
}
export default Heroes