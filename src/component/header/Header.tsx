
import { Link } from 'react-router-dom'
import image1 from '../../assets/image/banner4.png'


function Header() {
    

    
      
    

    return (
        <>
        
            
            <div className="d-flex align-items-center ">
                <img src={image1}  alt="image" width="100" />

                <ul className="nav col-10 md-auto mb-2 justify-content-center mb-md-0">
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
                    {/* <input
            type="search"
            className="form-control form-control-dark text-bg-dark"
            placeholder="Search..." aria-label="Search"/>
             */}
                   
                    {/* <button type="button" className="btn btn-outline-primary me-2">
                        Login 
                    </button>
                    <button type="button" className="btn btn-outline-primary me-2">
                        Sign-up
                    </button> */}
                </div>
            </div>
        </>
    )
}

export default Header