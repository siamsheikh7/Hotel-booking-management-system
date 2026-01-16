import React from 'react'
import Hero from '../Components/Home/Hero'
import TourChoice from '../Components/Home/Choice'
import HotOffers from '../Components/Home/HotOffer';
import Category from '../Components/Home/Category';
import Newsletter from '../Components/Home/NewsLetter';
import Testimonials from '../Components/Home/Testimonials';
import Gallery from '../Components/Home/Gallery';
import FinalBookingCTA from '../Components/Home/FinalBookingCTA';
import TrustedBrands from '../Components/Home/TrustedBrands';


const Home = () => {
  return (
    <div>
        <Hero/>
        <TourChoice/>
        <HotOffers/>
        <Category/>
        <Newsletter/>
        <Gallery/>
        
        <FinalBookingCTA/>
        <Testimonials/>
        <TrustedBrands/>
        
        
        
    </div>
  )
}

export default Home