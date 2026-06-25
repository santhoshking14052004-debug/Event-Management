import './App.css'
import { Route, Routes } from 'react-router-dom'
import Homepage from './component/pages/homepage/Homepage'
import About from './component/pages/about/About'
import Contact from './component/pages/contact/Contact'
import Gallery from './component/pages/gallery/Gallery'
import Testimorial from './component/pages/testimorial/Testimorial'



 




function App() {
 
  return (
    <>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Gallery" element={<Gallery/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/Testimorial"element={<Testimorial/>}/>
      
      
    </Routes>
    
  


    
    


  

    
      
   
      
             
                 
                  
         
    </>
  )
}

export default App
