import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import Gallery from '../sections/Gallery/Gallery';
import ServiceBanner from '../sections/ServiceBanner/ServiceBanner';
import Symptoms from '../sections/Symptoms/Symptoms';
import ServiceDetails from '../sections/ServiceDetails/ServiceDetails';

const Services = () => {
    useEffect(() => {
        document.title = 'Dental Services at Smile Connect | Preventive, Cosmetic & Advanced Care';
        window.scrollTo(0, 0);
    }, []);
    return (
        <>
            <Navbar />
            <ServiceBanner />
            <ServiceDetails />
            <Symptoms />
            <Gallery />
            <Footer />
        </>
    );
};

export default Services;