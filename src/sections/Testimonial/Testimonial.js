import React, { useState, useEffect } from 'react';
import './Testimonial.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { AiFillStar } from "react-icons/ai";
import { FaQuoteLeft } from "react-icons/fa";

const Testimonial = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonails = [
        {
            'name': 'Priya Sharma',
            'title': 'Product Manager',
            'description' : 'Exceptional dental care with a warm and welcoming atmosphere. Dr. Patel and the team made my root canal experience painless and comfortable. Highly recommend!',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'name': 'Rajesh Kumar',
            'title': 'Business Owner',
            'description' : 'Professional service, cutting-edge technology, and genuinely caring staff. I\'ve been coming here for 5 years and trust them completely with my dental health.',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'name': 'Anjali Gupta',
            'title': 'Freelance Designer',
            'description' : 'Best dental clinic in the city! The team explains everything clearly and treats patients with utmost respect. My teeth have never looked better!',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'name': 'Vikram Singh',
            'title': 'IT Consultant',
            'description' : 'Quick appointments, reasonable pricing, and outstanding results. The staff is friendly and the clinic is impeccably clean. Worth every penny!',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'name': 'Neha Patel',
            'title': 'Marketing Executive',
            'description' : 'I was nervous about my teeth whitening treatment, but the team put me at ease. The results exceeded my expectations. Thank you!',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        },
        {
            'name': 'Arjun Reddy',
            'title': 'Software Engineer',
            'description' : 'Modern facilities, experienced dentists, and excellent follow-up care. This clinic sets the gold standard for dental services.',
            'ratings':[<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>,<AiFillStar/>]
        }
    ]

    // Auto-scroll carousel every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonails.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonails.length]);

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonails.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonails.length) % testimonails.length);
    };

    return (
        <section className='testimonial-section pt-100 pb-100' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="testimonial-header text-center mb-80">
                    <SectionTitle 
                        subTitle="TESTIMONIALS"
                        title="What our patients say about us"
                        description="Real feedback from satisfied patients who trust us with their dental care"
                    />
                </div>

                <div className="testimonial-grid">
                    {
                        testimonails.map((testimonail, index) => (
                            <div key={index} className="testimonial-card">
                                <div className="quote-icon">
                                    <FaQuoteLeft />
                                </div>
                                <div className="testimonial-content">
                                    <p className="testimonial-text">{testimonail.description}</p>
                                    <div className="testimonial-rating">
                                        {testimonail.ratings.map((star, idx) => (
                                            <span key={idx} className="star">{star}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonail.name.charAt(0)}</div>
                                    <div className="author-info">
                                        <h4 className="author-name">{testimonail.name}</h4>
                                        <p className="author-title">{testimonail.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>

                {/* Mobile Carousel */}
                <div className="testimonial-carousel">
                    <div className="carousel-container">
                        {testimonails.map((testimonail, index) => (
                            <div 
                                key={index} 
                                className={`carousel-card ${index === currentIndex ? 'active' : ''}`}
                            >
                                <div className="quote-icon">
                                    <FaQuoteLeft />
                                </div>
                                <div className="testimonial-content">
                                    <p className="testimonial-text">{testimonail.description}</p>
                                    <div className="testimonial-rating">
                                        {testimonail.ratings.map((star, idx) => (
                                            <span key={idx} className="star">{star}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonail.name.charAt(0)}</div>
                                    <div className="author-info">
                                        <h4 className="author-name">{testimonail.name}</h4>
                                        <p className="author-title">{testimonail.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Carousel Indicators */}
                    <div className="carousel-indicators">
                        {testimonails.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;