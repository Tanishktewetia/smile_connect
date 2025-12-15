import React, { useState, useEffect } from 'react';
import './Notification.scss';

const Notification = ({ message, type = 'success', duration = 4000 }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    if (!isVisible) return null;

    return (
        <div className={`notification notification-${type}`}>
            <div className="notification-content">
                {type === 'success' && <span className="icon">✓</span>}
                {type === 'error' && <span className="icon">✕</span>}
                {type === 'warning' && <span className="icon">⚠</span>}
                <span className="message">{message}</span>
            </div>
        </div>
    );
};

export default Notification;
