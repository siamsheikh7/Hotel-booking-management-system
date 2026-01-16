import React from 'react'
import FacilitiesHero from '../Components/Facilities/Hero';
import FacilitiesOverview from '../Components/Facilities/FacilitiesOverview';
import ImmersiveFacility from '../Components/Facilities/ImmersiveFacility';
import FacilityMenu from '../Components/Facilities/FacilityMenu';
import Newsletter from '../Components/Facilities/Newsletter';
import BookingSection from '../Components/Facilities/BookingSection';

const Facalitics = () => {
  return (
    <>
    <FacilitiesHero/>    
    <ImmersiveFacility/>
    <FacilityMenu/>
    <Newsletter/>
    <FacilitiesOverview/>
    <BookingSection/>
    
    </>
  )
}

export default Facalitics;