import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import LandNavbar from '../common/LandNavbar'
import HeroSection from '../LandingPageComponents/HeroSection'
import DonationList from '../LandingPageComponents/DonationList'
import ChooseUs from '../LandingPageComponents/ChooseUs'
import LandFooter from '../common/LandFooter'
import CategoriesGrid from '../LandingPageComponents/CategoriesGrid'
import '../../LandingPage.css' // Import custom styles

function LandingPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const section = document.getElementById(location.state.scrollTo);
      if (section) {
        // Small timeout to ensure DOM is fully rendered
        setTimeout(() => {
          if (window.lenis) {
            window.lenis.scrollTo('#' + location.state.scrollTo);
          } else {
            section.scrollIntoView({ behavior: 'smooth' });
          }
          // Clear the state so it doesn't persist on reload
          window.history.replaceState({}, document.title);
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="landing-page-wrapper">
      <LandNavbar />
      <HeroSection />
      <CategoriesGrid />
      <DonationList />
      <ChooseUs />
      <LandFooter />
    </div>
  )
}

export default LandingPage