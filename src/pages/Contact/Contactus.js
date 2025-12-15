import React, { useEffect } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import './Contactus.scss';
import ContactForm from '../../components/ContactForm/ContactForm';
import LocationMap from '../../sections/LocationMap/LocationMap';
import Footer from '../../sections/Footer/Footer';
import contactHeroImage from '../../assets/contact/chill.png';

const Contactus = () => {
    useEffect(() => {
        document.title = 'Contact Smile Connect | Book Your Dental Appointment Today';
    }, []);

    return (
        <>
            <section className='contact-section'>
                <Navbar />
                <div className="container">
                    <div className="contact-hero">
                        <div className="hero-content" data-aos="fade-right" data-aos-duration="2000">
                            <h1>Contact Us</h1>
                            <p>Get in touch with our dental team for appointments, questions, or urgent dental concerns. We're here to help and will respond promptly.</p>
                        </div>
                        <div className="hero-image" data-aos="fade-left" data-aos-duration="2000">
                            <img src={contactHeroImage} alt="Relaxed Dental Care" />
                        </div>
                    </div>
                </div>
            </section>
            <ContactForm />
            <LocationMap />
            <Footer />
        </>
    );
};

export default Contactus;