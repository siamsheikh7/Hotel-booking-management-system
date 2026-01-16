import React from 'react'
import GalleryHero from '../Components/Gallery/GalleryHero';
import GalleryFilterable from '../Components/Gallery/GalleryFilterable';
import GalleryLightbox from '../Components/Gallery/GalleryLightbox';
import MomentsExperiences from '../Components/Gallery/MomentsExperiences';
import VideoStrip from '../Components/Gallery/VideoStrip';
import { GrGallery } from 'react-icons/gr';
import GalleryCTA from '../Components/Gallery/GalleryCTA';


const Memory = () => {
  return (
    <>
    <GalleryHero/>
    <MomentsExperiences/>
    <GalleryFilterable/>
    <VideoStrip/>
    <GalleryLightbox/>
    <GalleryCTA/>
    

    </>
  )
}

export default Memory;