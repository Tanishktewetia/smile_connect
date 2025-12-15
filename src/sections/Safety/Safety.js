import React from 'react';
import './Safety.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const Safety = () => {
    return (
        <section className='safety-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="safety-header text-center">
                    <SectionTitle 
                        subTitle="SAFETY"
                        title="Patient safety is our priority"
                        description="Patient safety is built into every part of our care. We follow strict sterilization protocols, use modern equipment, and adhere to established clinical standards to ensure a safe, hygienic, and comfortable environment for every visit."
                    />
                </div>

                <div className="video-frame-wrapper">
                    <div className="video-frame">
                        <div className="frame-border">
                            <div className="video-container ratio ratio-16x9">
                                <iframe src="https://www.youtube.com/embed/f4jG8BCl5s0" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen>
                                </iframe>
                            </div>
                        </div>
                        <div className="frame-accent-top"></div>
                        <div className="frame-accent-bottom"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Safety;