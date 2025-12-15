import React from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import priorityImg from '../../assets/about/priority.png';
import './Priority.scss';

const Priority = () => {
    return (
        <section className='priority-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5 col-md-6">
                        <div className="photo-frame-wrapper">
                            <div className="photo-frame">
                                <div className="frame-border">
                                    <div className="frame-inner">
                                        <img src={priorityImg} alt="Our Priority" />
                                    </div>
                                </div>
                                <div className="frame-accent-top"></div>
                                <div className="frame-accent-bottom"></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 col-md-6">
                        <div className="priority-text">
                            <SectionTitle 
                                subTitle="OUR PRIORITY" 
                                title="Our clients are our priority"
                                description="Your comfort, safety, and long-term oral health guide every decision we make. We take time to listen, explain treatment options clearly, and deliver care using modern techniques designed for reliable, lasting results."
                            />

                            <div className="theme-btn">
                                <Link to='/contact'>Book an appointment</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Priority;