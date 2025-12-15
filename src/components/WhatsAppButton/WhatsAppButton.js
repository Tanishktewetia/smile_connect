import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.scss';

const WhatsAppButton = () => {
    const whatsappNumber = '919258439886'; // Replace with your WhatsApp number
    const whatsappMessage = 'Hello! I would like to know more about your dental services.';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
            title="Chat with us on WhatsApp"
        >
            <FaWhatsapp />
        </a>
    );
};

export default WhatsAppButton;
