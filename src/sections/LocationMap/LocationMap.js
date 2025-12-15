import React from 'react';
import './LocationMap.scss';

const LocationMap = () => {
    return (
        <section className="location-map-section">
            <div className="map-frame">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8906234815825!2d77.18545291508307!3d28.632773592387527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2cc429ec689%3A0x8f8f8f8f8f8f8f8f!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1633024800000!5m2!1sen!2sin"
                    style={{ border: 0, borderRadius: '15px', width: '100%', height: '100%' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Smile Connect Dental Location"
                ></iframe>
            </div>
        </section>
    );
};

export default LocationMap;
