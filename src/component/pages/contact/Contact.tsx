


import { Link} from 'react-router-dom'
import banner14 from '../../../assets/image/banner14.jpg'

function Contact() {
  

  return (
    <>
      <div className="bg-black text-white">
        <div className="align-items-center ">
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
           <span className="highlights-eyebrow">Golden Moments</span>
      <h2>Where Dreams Become Events</h2>
      <p className="highlights-subtext">
        From weddings to corporate events, we turn your vision into extraordinary experiences.
      </p>

          <div className="col-md-7 text-end">
            <form className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3" role="search"></form>
          </div>
        </div>
      </div>

      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={banner14} className="d-block w-100" alt="..." />
          </div>
        </div>
        
      </div>
      <section className="contact-section py-5">
    <div className="container">
        <div className="row">

            
            <div className="col-lg-5 text-white">
                <h1 className="mb-5">Get in Touch</h1>

                <div className="mb-5">
                    <h3>📍 Pondicherry</h3>
                    <p>
                        
                         Pondicherry &
                        Tamil Nadu, India.
                    </p>
                </div>

                

                <div className="mb-4">
                    <p>
                        <strong>Mobile:</strong> +91 7548807159,
                        
                    </p>

                    <p>
                        <strong>Ice Cream,Popcorn,Desserts,Decorations,DJ,Grand Entry</strong> 
                    </p>
                </div>

                <div>
                    <p>Premium Wedding & Events Management In Pondy & Tn</p>
                </div>
            </div>

            
            <div className="col-lg-7">
                <form>

                    <div className="mb-4">
                        <label className="form-label text-white">
                            Name <span className="text-danger"></span>
                        </label>
                        <input type="text" className="form-control custom-input" />
                    </div>

                    <div className="mb-4">
                        <label className="form-label text-white">
                            Email <span className="text-danger"></span>
                        </label>
                        <input type="email" className="form-control custom-input" />
                    </div>

                    <div className="mb-4">
                        <label className="form-label text-white">
                            Phone <span className="text-danger"></span>
                        </label>
                        <input type="text" className="form-control custom-input" />
                    </div>

                    <div className="mb-4">
                        <label className="form-label text-white">
                            Message <span className="text-danger"></span>
                        </label>
                        <textarea rows={8} className="form-control custom-input"></textarea>
                    </div>

                    <button className="btn btn-warning px-5 py-2">
                        Send Message
                    </button>

                </form>
            </div>

        </div>
    </div>
</section>
    </>
  )
}
export default Contact