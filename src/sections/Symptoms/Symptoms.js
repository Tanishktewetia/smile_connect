import React from 'react';
import './Symptoms.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTooth, faHeartbeat, faMoon, faBolt, faPalette, faThermometerHalf, faFire, faCircleExclamation } from '@fortawesome/free-solid-svg-icons';

const Symptoms = () => {
    const symptomsData = [
        {
            'icon': faBolt,
            'title': 'Spontaneous Tooth Pain',
            'description': 'Sudden, unprovoked pain that occurs without eating or drinking, often caused by nerve inflammation.'
        },
        {
            'icon': faHeartbeat,
            'title': 'Persistent Toothache',
            'description': 'Continuous or recurring pain that does not go away and may worsen over time.'
        },
        {
            'icon': faMoon,
            'title': 'Night-Time (Nocturnal) Pain',
            'description': 'Pain that wakes you up at night or becomes more intense when lying down.'
        },
        {
            'icon': faTooth,
            'title': 'Pain When Chewing or Biting',
            'description': 'Sharp pain or discomfort when applying pressure to the tooth, indicating possible root infection.'
        },
        {
            'icon': faPalette,
            'title': 'Tooth Discoloration',
            'description': 'Darkening or graying of a tooth, commonly associated with nerve damage or internal decay.'
        },
        {
            'icon': faThermometerHalf,
            'title': 'Extreme Sensitivity to Hot or Cold',
            'description': 'Lingering sensitivity after consuming hot or cold foods or beverages.'
        },
        {
            'icon': faFire,
            'title': 'Swollen or Tender Gums',
            'description': 'Inflammation, swelling, or tenderness around the affected tooth.'
        },
        {
            'icon': faCircleExclamation,
            'title': 'Gum Abscess or Pimple-Like Bump',
            'description': 'A small swelling on the gums near the tooth, often a sign of advanced infection.'
        }
    ]

    return (
        <section className='symptoms-section'>
            <div className="container">
                <div className="symptoms-header">
                    <h2>Root Canal Symptoms</h2>
                    <p className="symptoms-subtitle">Signs and Symptoms You Need Root Canal Treatment</p>
                    <p className="symptoms-description">
                        Root canal treatment is necessary when the pulp of your tooth becomes infected or inflamed. 
                        Recognizing these warning signs early can help preserve your natural tooth and prevent more serious complications.
                    </p>
                </div>

                <div className="symptoms-grid">
                    {symptomsData.map((symptom, index) => (
                        <div key={index} className="symptom-card">
                            <div className="card-icon-wrapper">
                                <div className="card-icon-bg"></div>
                                <div className="card-icon">
                                    <FontAwesomeIcon icon={symptom.icon} />
                                </div>
                            </div>
                            <div className="card-content">
                                <h3>{symptom.title}</h3>
                                <p>{symptom.description}</p>
                            </div>
                            <div className="card-accent"></div>
                        </div>
                    ))}
                </div>

                <div className="symptoms-footer">
                    <div className="footer-card">
                        <h4>Don't Ignore These Signs</h4>
                        <p>
                            If you're experiencing any of these symptoms, schedule an appointment with us immediately. 
                            Early treatment can save your tooth and prevent serious complications.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Symptoms;