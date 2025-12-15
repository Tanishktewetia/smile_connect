import React from 'react';
import './Emergency.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { Link } from 'react-router-dom';
import { faClock, faHeartbeat, faTooth, faBolt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Emergency = () => {
    const scrollToBanner = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const features = [
        {
            icon: faClock,
            title: 'Available 24/7',
            description: 'Round-the-clock dental care for urgent situations anytime, day or night.'
        },
        {
            icon: faBolt,
            title: 'Fast Response',
            description: 'Same-day appointments available. Quick pain relief without unnecessary waiting.'
        },
        {
            icon: faHeartbeat,
            title: 'Compassionate Care',
            description: 'Our gentle, experienced team understands dental anxiety and provides comfort.'
        },
        {
            icon: faTooth,
            title: 'Expert Treatment',
            description: 'Specialized emergency dental services for complex cases and conditions.'
        }
    ];

    return (
        <section className='emergency-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="emergency-header text-center mb-80">
                    <SectionTitle 
                        subTitle="Dental 24H Emergency" 
                        title="Immediate, compassionate care when you need it most." 
                        description="Our local dental team is available 24/7 to treat toothaches, broken teeth, swelling, infections, and other urgent dental emergencies. Same-day appointments. Fast pain relief. No unnecessary waiting."
                    />
                </div>

                <div className="emergency-features">
                    {features.map((feature, index) => (
                        <div key={index} className="emergency-card">
                            <div className="card-icon">
                                <FontAwesomeIcon icon={feature.icon} />
                            </div>
                            <h3 className="card-title">{feature.title}</h3>
                            <p className="card-description">{feature.description}</p>
                        </div>
                    ))}
                </div>

                <div className="emergency-cta">
                    <div className="cta-content">
                        <h3>Don't Suffer in Pain</h3>
                        <p>Contact us immediately for emergency dental care. We're here for you.</p>
                        <div className="cta-buttons">
                            <Link 
                                to="/contact#contact-form" 
                                className="btn-primary"
                                onClick={scrollToBanner}
                            >
                                Book Emergency Appointment
                            </Link>
                            <a href="tel:(123) 456-7890" className="btn-secondary">Call Now</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Emergency;