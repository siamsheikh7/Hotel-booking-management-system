import React from 'react'
import RoomsHero from '../Components/Room/Hero';
import RoomsSection from '../Components/Room/Roomlisting';
import AmenitiesSection from '../Components/Room/AmenitiesSection';
import SpecialOffers from '../Components/Room/SpecialOffers';
import Newsletter from '../Components/Room/Newsletter';
import RoomBookingDetails from '../Components/Room/RoomBookingDetails';
import GuestExperience from '../Components/Room/GuestExperience';

const Rooms = () => {
  return (
    <>
    <RoomsHero/>
    <RoomsSection/>
    <AmenitiesSection/>
    <SpecialOffers/>
    <Newsletter/>
    <RoomBookingDetails/>
    <GuestExperience/>

    </>
  )
}

export default Rooms;