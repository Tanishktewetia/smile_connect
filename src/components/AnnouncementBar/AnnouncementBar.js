import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import './AnnouncementBar.scss';

const AnnouncementBar = () => {
    return (
        <div className="announcement-bar" style={{ backgroundColor: '#3f8dbc' }}>
            <div className="announcement-content">
                <div className="announcement-item">
                    <FontAwesomeIcon icon={faClock} className="announcement-icon" />
                    <span>Mon to Sat: 10:00 AM to 8:30 PM | Sun: 1:00 PM to 8:00 PM</span>
                </div>
                <a href="mailto:abc123@gmail.com" className="announcement-item announcement-link">
                    <FontAwesomeIcon icon={faEnvelope} className="announcement-icon" />
                    <span>abc123@gmail.com</span>
                </a>
                <a href="tel:+911234567890" className="announcement-item announcement-link">
                    <FontAwesomeIcon icon={faPhone} className="announcement-icon" />
                    <span>+91 1234567890</span>
                </a>
            </div>
        </div>
    );
};

export default AnnouncementBar;
