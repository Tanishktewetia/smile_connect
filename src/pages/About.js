import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import AboutBanner from '../sections/AboutBanner/AboutBanner';
import Faq from '../sections/Faq/Faq';
import Priority from '../sections/Priority/Priority';
import Safety from '../sections/Safety/Safety';
import Team from '../sections/Team/Team';
import Footer from '../sections/Footer/Footer';

const About = () => {
    const location = useLocation();

    useEffect(() => {
        document.title = 'About Smile Connect | Expert Dentists & Patient-First Care';
    }, []);

    useEffect(() => {
        // Scroll to element if hash exists
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 200);
            }
        } else {
            // Scroll to top if no hash
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <>
            <Navbar />
            <AboutBanner />
            <Priority />
            <Safety />
            <div id="team">
                <Team />
            </div>
            <div id="faq">
                <Faq />
            </div>
            <Footer />
        </>
    );
};

export default About;