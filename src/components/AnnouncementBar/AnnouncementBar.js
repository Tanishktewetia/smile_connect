import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import './AnnouncementBar.scss';
import CLINIC from '../../config/clinic';

const AnnouncementBar = () => {
    return (
        <div className="announcement-bar">
            <div className="announcement-content">
                <div className="announcement-item">
                    <FontAwesomeIcon icon={faClock} className="announcement-icon" />
                    <span>{CLINIC.hours.short}</span>
                </div>
                <a href={`mailto:${CLINIC.email}`} className="announcement-item announcement-link">
                    <FontAwesomeIcon icon={faEnvelope} className="announcement-icon" />
                    <span>{CLINIC.email}</span>
                </a>
                <a href={CLINIC.phone.href} className="announcement-item announcement-link">
                    <FontAwesomeIcon icon={faPhone} className="announcement-icon" />
                    <span>{CLINIC.phone.display}</span>
                </a>
            </div>
        </div>
    );
};

export default AnnouncementBar;
