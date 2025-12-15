import React from 'react';
import './Features.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import featuresData from './FeaturesData';

const Features = () => {
    return (
        <section className='features-section pt-100 pb-100' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="features-header text-center mb-80">
                    <SectionTitle 
                        subTitle="Features" 
                        title="Specialized care through experiences" 
                        description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
                    />
                </div>

                <div className="features-grid">
                    {
                        featuresData.map((singleFeature, index) => 
                            <div key={index} className="feature-item">
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <div className="icon-background"></div>
                                        <div className="feature-icon">
                                            {singleFeature.icon}
                                        </div>
                                    </div>
                                    <h3 className="feature-title">{singleFeature.title}</h3>
                                    <p className="feature-description">{singleFeature.description}</p>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </section>
    );
};

export default Features;