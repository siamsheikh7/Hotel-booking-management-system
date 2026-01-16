import React from 'react';
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Footer from './Components/Footer';
import Rooms from './Pages/Rooms';
import Facalitics from './Pages/Facalitics';
import Offers from './Pages/Offers';
import Memory from './Pages/Memory';
import Contact from './Pages/Contact';
import HelpCenterChat from './Components/HelpCenterChat';
import ScrollToTopButton from './Components/ScrollToTopButton';
import ScrollToTop from "./Components/ScrollToTop";

 

const App = () => {
  return (
    <>
    <Router>
    <ScrollToTop />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/rooms' element={<Rooms/>} />
        <Route path='/facilities' element={<Facalitics/>}/>
        <Route path='/offers' element={<Offers/>}/>
        <Route path='/gallery' element={<Memory/>}/>
        <Route path='/contact' element={<Contact/>}/>




      
      </Routes>

   
    
    <Footer/>
    <HelpCenterChat />
    <ScrollToTopButton />
    </Router>
    
    </>
  )
}

export default App