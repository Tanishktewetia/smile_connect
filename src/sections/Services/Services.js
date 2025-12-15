import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import './Services.scss';
import ServicesData from './ServiceData';
import { Link } from 'react-router-dom';
import { BsFillArrowRightCircleFill } from "react-icons/bs";


const Services = () => {
    return (
        <section className='service-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row mb-50">
                    <div className="col-lg-6 col-sm-6">
                        <SectionTitle title="Feel amazing about your oral health" subTitle="Services"/>
                    </div>
                    <div className="col-lg-6 col-sm-6">
                        <p className='service-title-text'>We offer a comprehensive range of dental services designed to meet all your oral health needs. From preventive care and routine cleanings to advanced cosmetic and restorative treatments, our experienced team is dedicated to delivering exceptional results and ensuring your smile remains healthy and beautiful for years to come.</p>
                    </div>
                </div>

                <div className="services-grid">
                    {
                        ServicesData.map((singleService, index) => (
                            <div key={index} className="service-card">
                                <div className="service-card-inner">
                                    <div className="service-icon-wrapper">
                                        <img src={singleService.icon} alt={singleService.title} className="service-icon"/>
                                    </div>
                                    <h3 className="service-title">{singleService.title}</h3>
                                    <p className="service-description">{singleService.description}</p>
                                    <Link to='#' className="service-link">
                                        Learn More
                                        <BsFillArrowRightCircleFill/>
                                    </Link>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className="services-link text-center">
                <Link to='/services'>
                    View all service list
                    <BsFillArrowRightCircleFill/>
                </Link>
            </div>
        </section>
    );
};

export default Services;