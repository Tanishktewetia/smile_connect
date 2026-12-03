import React from 'react';
import './ServiceDetails.scss';
import serviceImage1 from '../../assets/service/1.jpg';
import serviceImage2 from '../../assets/service/2.jpg';
import serviceImage3 from '../../assets/service/3.jpg';
import serviceImage4 from '../../assets/service/4.jpg';

const ServiceDetails = () => {
    const services = [
        {
            id: 1,
            title: 'Dentures',
            description: 'Custom-fitted dentures that restore your smile and improve functionality. Comfortable, natural-looking solutions for missing teeth.',
            image: serviceImage1,
            link: 'Learn More'
        },
        {
            id: 2,
            title: 'Implants',
            description: 'Permanent tooth replacement that feels like natural teeth. Durable, strong, and the gold standard for replacing missing teeth.',
            image: serviceImage2,
            link: 'Learn More'
        },
        {
            id: 3,
            title: 'Whitening',
            description: 'Professional teeth whitening treatments that safely remove stains and discoloration. Achieve a bright, radiant smile.',
            image: serviceImage3,
            link: 'Learn More'
        },
        {
            id: 4,
            title: 'Root Canal',
            description: 'Expert root canal treatment to save your tooth. Remove infected pulp and seal the tooth to prevent further damage.',
            image: serviceImage4,
            link: 'Learn More'
        }
    ];

    return (
        <section className='service-details'>
            <div className="container">
                <div className="section-header">
                    <h2>Services</h2>
                </div>
                
                <div className="row">
                    {services.map(service => (
                        <div key={service.id} className="col-lg-3 col-md-6 mb-4">
                            <div className="service-card">
                                <div className="service-image-wrapper">
                                    <img loading="lazy" decoding="async" src={service.image} alt={service.title} className="service-image"/>
                                </div>
                                <div className="service-content">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <button className="learn-more-btn" style={{background: 'none', border: 'none', padding: 0, cursor: 'pointer'}}>{service.link}</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceDetails;
