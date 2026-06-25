import Footer from "../../footer/Footer"
import Header from "../../header/Header"
import Heroes from "../../heroes/Heroes"


function Homepage(){
    return(
        <div className="homepage bg-black text-white">
        
        <Header/>
        <Heroes/>
        <Footer/>
        </div>
    )

}
export default Homepage