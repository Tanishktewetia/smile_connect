import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.scss';
import CLINIC from '../../config/clinic';

const WhatsAppButton = () => {
    const whatsappNumber = CLINIC.whatsapp;
    const whatsappMessage = 'Hello! I would like to know more about your dental services.';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
            title="Chat with us on WhatsApp"
            aria-label="Chat with us on WhatsApp"
        >
            <FaWhatsapp />
        </a>
    );
};

export default WhatsAppButton;
