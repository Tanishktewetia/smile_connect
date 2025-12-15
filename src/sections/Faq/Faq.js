import React, { useState } from 'react';
import './Faq.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { FaPlus, FaMinus } from 'react-icons/fa';

const Faq = () => {
    const [activeId, setActiveId] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "Do you accept walk-ins or emergency appointments?",
            answer: "Yes. We offer same-day emergency appointments whenever possible. If you're experiencing pain, swelling, or dental trauma, contact us immediately for prompt care."
        },
        {
            id: 2,
            question: "Are dental treatments painful?",
            answer: "Most procedures are performed with modern anesthesia and techniques designed to minimize discomfort. Our team focuses on gentle care and will ensure you're comfortable throughout your visit."
        },
        {
            id: 3,
            question: "How often should I visit the dentist?",
            answer: "We recommend a routine dental checkup and cleaning every six months. Some patients may need more frequent visits based on their oral health needs."
        },
        {
            id: 4,
            question: "Do you offer cosmetic dental treatments?",
            answer: "Yes. We provide cosmetic services including teeth whitening, veneers, and smile-enhancing treatments designed to improve both appearance and function."
        },
        {
            id: 5,
            question: "Are dental X-rays safe?",
            answer: "Yes. We use low-radiation digital X-rays that meet strict safety standards and are used only when clinically necessary."
        },
        {
            id: 6,
            question: "What should I do if I have a dental emergency?",
            answer: "If you have severe pain, swelling, a broken tooth, or bleeding, contact our clinic immediately. Early treatment helps prevent further damage and relieves pain faster."
        },
        {
            id: 7,
            question: "How long do dental implants last?",
            answer: "With proper care and good oral hygiene, dental implants can last many years—and often a lifetime. Regular checkups are essential to maintain long-term success."
        },
        {
            id: 8,
            question: "Do you treat children and families?",
            answer: "Yes. We provide dental care for patients of all ages, including children, adults, and seniors, in a comfortable and welcoming environment."
        },
        {
            id: 9,
            question: "How can I maintain good oral health at home?",
            answer: "Brush twice daily, floss regularly, limit sugary foods, and maintain routine dental visits. We also provide personalized hygiene advice during your appointments."
        },
        {
            id: 10,
            question: "What can I expect during my first visit?",
            answer: "Your first visit includes a comprehensive oral examination, necessary X-rays, and a discussion of your dental health and treatment options. We take time to answer all your questions."
        }
    ];

    const toggleFaq = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <section className='faq-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="faq-header text-center">
                    <SectionTitle
                        title="Frequently Asked Questions"
                        description="Find answers to common questions about our dental services, treatments, and patient care."
                    />
                </div>

                <div className="faq-container">
                    <div className="faq-list">
                        {faqs.map((faq) => (
                            <div key={faq.id} className="faq-item">
                                <button 
                                    className={`faq-question ${activeId === faq.id ? 'active' : ''}`}
                                    onClick={() => toggleFaq(faq.id)}
                                >
                                    <span className="question-text">{faq.question}</span>
                                    <span className="faq-icon">
                                        {activeId === faq.id ? <FaMinus /> : <FaPlus />}
                                    </span>
                                </button>
                                {activeId === faq.id && (
                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;