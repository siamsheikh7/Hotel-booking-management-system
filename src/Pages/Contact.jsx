import React from 'react';
import ContactHero from '../Components/Contact/Hero';
import QuickContactOptions from '../Components/Contact/QuickContactOptions';
import MainContactForm from '../Components/Contact/MainContactForm';
import MapAndHotelDetails from '../Components/Contact/MapAndHotelDetails';
import HelpFaqStrip from '../Components/Contact/HelpFaqStrip';

const Contact = () => {
  return (
    <>
    <ContactHero/>
    <QuickContactOptions/>
    <MainContactForm/>
    <MapAndHotelDetails/>
    <HelpFaqStrip/>

    </>
  )
}

export default Contact;