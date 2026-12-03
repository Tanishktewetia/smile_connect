import React from 'react';
import './Expert.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { BsFillCheckCircleFill } from "react-icons/bs";
import expertImg from '../../assets/expert.jpg';

const Expert = () => {
    return (
        <section className='expert-section'>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-text">
                            <SectionTitle 
                                subTitle="EXPERTS IN DENTAL"
                                title="Experienced dentists dedicated to exceptional care."
                                description="Our team of highly qualified dental professionals brings years of expertise and a commitment to providing the highest standard of care. We combine advanced techniques with a patient-first approach to ensure your smile is in the best hands."
                            />

                            <ul>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Experienced, certified dental specialists
                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Latest technology and treatment methods
                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Personalized treatment plans for every patient
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-img">
                            <img loading="lazy" decoding="async" src={expertImg} alt="The Smile Connect Dental team" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Expert;