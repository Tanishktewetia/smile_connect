import React from 'react';
import './Features.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import featuresData from './FeaturesData';

const Features = () => {
    return (
        <section className='features-section pt-100 pb-100'>
            <div className="container">
                <div className="features-header text-center mb-80">
                    <SectionTitle 
                        subTitle="Features" 
                        title="Specialized care through experiences" 
                        description="Gentle, evidence-based dentistry from a team that takes the time to explain every option, so you always know what comes next."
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