import React from 'react'
import OfferHero from '../Components/Offer/Hero';
import FeaturedOffers from '../Components/Offer/FeaturedOffers';
import OffersSection from '../Components/Offer/OffersSection';
import AllAvailableOffers from '../Components/Offer/AllOffers';
import LimitedTimeOffer from '../Components/Offer/LimitedTimeOffer';
import CustomerSavings from '../Components/Offer/CustomerSavings';
import FinalCTA from '../Components/Offer/FinalCTA';


const Offers = () => {
  return (
    <>
    <OfferHero/>
    <OffersSection/>
    <FeaturedOffers/>
    <AllAvailableOffers/>
    <LimitedTimeOffer/>
    <CustomerSavings/>
    <FinalCTA/>
  
      
    </>
  )
}

export default Offers;