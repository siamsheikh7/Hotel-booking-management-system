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
import Signup from "./Pages/Signup";
import BookingSystem from './Pages/BookingSystem';
import Login from './Pages/login';
import LimitedOfferView from './Components/AllPages/LimitedOfferView';
import TourDetails from './Components/AllPages/TourDetails';
import RoomView from './Components/AllPages/RoomView';
import AllRoomView from './Components/AllPages/AllRoomView';
import SpecialOfferDetails from './Components/AllPages/SpecialOfferDetails';
import FacilitiesViewDetails from './Components/AllPages/FacilitiesViewDetails';

 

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


        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/booking" element={<BookingSystem />} />
        <Route path="/offer/:id" element={<LimitedOfferView />} />
        <Route path="/tour/:id" element={<TourDetails/>} />
        <Route path="/rooms/:slug" element={<RoomView/>} />
        <Route path="/room" element={<AllRoomView/>} />
        <Route path="/special-offer/:id" element={<SpecialOfferDetails/>} />
        <Route path="/facility/:id" element={<FacilitiesViewDetails/>} />
      </Routes>
    <Footer/>
    <HelpCenterChat />
    <ScrollToTopButton />
    </Router>
    
    </>
  )
}

export default App