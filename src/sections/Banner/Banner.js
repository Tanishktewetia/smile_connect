import React from 'react';
import './Banner.scss';
import bannerBg from '../../assets/banner/banner.png';
import AppointmentForm from './AppointmentForm';
import { FaPhoneAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import CLINIC from '../../config/clinic';

const Banner = () => {
    const navigate = useNavigate();

    const handleBookNow = () => {
        navigate('/contact', { state: { scrollToForm: true } });
    };

    return (
        <section className='section-bg section-common banner-section' style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="banner-text">
                                    <h1>Modern Care for <span className="highlight">Every Smile.</span></h1>
                                    <p className="banner-paragraph">Experience exceptional dental care with our team of experienced professionals. We provide comprehensive treatments to keep your smile healthy and beautiful.</p>

                                    <div className="banner-bottom">
                                        <div className="banner-call">
                                            <div className='icon'>
                                                <FaPhoneAlt />
                                            </div>
                                            <div className='call-text'>
                                                <p>Dental 24H Emergency</p>
                                                <h6><a href={CLINIC.phone.href}>{CLINIC.phone.display}</a></h6>
                                            </div>
                                        </div>
                                        <button className="book-now-btn" onClick={handleBookNow}>Book Now</button>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="banner-img-area">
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