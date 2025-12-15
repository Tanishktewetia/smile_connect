import React from 'react';
import './Banner.scss';
import {Link} from 'react-router-dom';
import bannerBg from '../../assets/banner/banner.png';
import AppointmentForm from './AppointmentForm';
import { FaPhoneAlt } from 'react-icons/fa';

const Banner = () => {

    return (
        <section className='section-bg section-common banner-section' style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="banner-text" data-aos="fade-up" data-aos-duration="2000">
                                    <h1>Modern Care for Every Smile.</h1>
                                    <p>Experience exceptional dental care with our team of experienced professionals. We provide comprehensive treatments to keep your smile healthy and beautiful.</p>

                                    <div className="banner-bottom">
                                        <div className="banner-call">
                                            <div className='icon'>
                                                <FaPhoneAlt />
                                            </div>
                                            <div className='call-text'>
                                                <p>Dental 24H Emergency</p>
                                                <h6>+91 1234567890</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="banner-img-area" data-aos="fade-up" data-aos-duration="2000" data-aos-delay="500">
                                    <AppointmentForm />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;