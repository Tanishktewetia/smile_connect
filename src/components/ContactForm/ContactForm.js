import React, { useState } from 'react';
import './ContactForm.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faClock, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import Notification from '../Notification/Notification';
import { submitAppointmentForm } from '../../services/appointmentService';
import CLINIC from '../../config/clinic';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        message: ''
    });

    const [notification, setNotification] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const services = [
        'Teeth Whitening',
        'Root Canal',
        'Dental Implants',
        'Crowns & Bridges',
        'Orthodontics',
        'Cleaning & Checkup',
        'Gum Disease Treatment',
        'Tooth Extraction'
    ];

    const timeSlots = [
        '10:00 AM',
        '10:30 AM',
        '11:00 AM',
        '11:30 AM',
        '12:00 PM',
        '12:30 PM',
        '2:00 PM',
        '2:30 PM',
        '3:00 PM',
        '3:30 PM',
        '4:00 PM',
        '4:30 PM',
        '5:00 PM',
        '5:30 PM',
        '6:00 PM',
        '6:30 PM',
        '7:00 PM',
        '7:30 PM',
        '8:00 PM'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submitFormToDatabase();
    };

    const submitFormToDatabase = async () => {
        // Validate all required fields
        if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.date || !formData.time) {
            setNotification({
                message: 'Please fill in all required fields (Name, Email, Phone, Service, Date, and Time)',
                type: 'error'
            });
            return;
        }

        console.log('Submitting form data:', formData);
        setIsSubmitting(true);
        const result = await submitAppointmentForm(formData, 'contact_page');
        console.log('Form submission result:', result);
        
        if (result.success) {
            setNotification({
                message: result.message,
                type: 'success'
            });
            // Reset form
            setFormData({
                name: '',
                email: '',
                address: '',
                phone: '',
                service: '',
                date: '',
                time: '',
                message: ''
            });
        } else {
            setNotification({
                message: result.message,
                type: 'error'
            });
        }
        
        setIsSubmitting(false);
        
        // Clear notification after 4 seconds
        setTimeout(() => {
            setNotification(null);
        }, 4000);
    };

    return (
        <div className="contact-form-wrapper">
            {notification && (
                <Notification 
                    message={notification.message} 
                    type={notification.type}
                />
            )}
            <div className="container">
                <div className="form-and-info-container">
                    {/* Form Section */}
                    <div className="form-container">
                        <div className="form-header">
                            <h2>Book Your Appointment</h2>
                            <p>Fill out the form to schedule your dental appointment</p>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input
                            aria-label="Enter your full name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                            aria-label="Enter your email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Phone Number *</label>
                                    <input
                            aria-label="Enter your phone number"
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Address</label>
                                    <input
                            aria-label="Enter your address (Optional)"
                                        type="text"
                                        name="address"
                                        placeholder="Enter your address (Optional)"
                                        value={formData.address}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Select Service *</label>
                                    <select
                            aria-label="Select service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose a service</option>
                                        {services.map((service, idx) => (
                                            <option key={idx} value={service}>{service}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Appointment Date *</label>
                                    <input
                            aria-label="Preferred date"
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group time-selector">
                                    <label>Select Time Slot *</label>
                                    {/* Desktop: Grid Layout */}
                                    <div className="time-grid">
                                        {timeSlots.map((slot, idx) => (
                                            <label key={idx} className="time-option">
                                                <input
                            aria-label="Select time slot"
                                                    type="radio"
                                                    name="time"
                                                    value={slot}
                                                    checked={formData.time === slot}
                                                    onChange={handleChange}
                                                    required
                                                />
                                                <span>{slot}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {/* Mobile: Dropdown */}
                                    <select
                            aria-label="Select time slot"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        className="time-dropdown"
                                        required
                                    >
                                        <option value="">Select a time slot</option>
                                        {timeSlots.map((slot, idx) => (
                                            <option key={idx} value={slot}>{slot}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>Message / Special Requests</label>
                                    <textarea
                            aria-label="Any additional information or special requests..."
                                        name="message"
                                        placeholder="Any additional information or special requests..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                    ></textarea>
                                </div>
                            </div>

                            <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Submitting...' : 'Book Appointment'}
                            </button>
                        </form>
                    </div>

                    {/* Info Section */}
                    <div className="clinic-info">
                        <h3>Contact Information</h3>
                        
                        <div className="info-card">
                            <div className="info-icon">
                                <FontAwesomeIcon icon={faMapMarkerAlt} />
                            </div>
                            <div className="info-details">
                                <h4>Address</h4>
                                <p>{CLINIC.address}</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <FontAwesomeIcon icon={faClock} />
                            </div>
                            <div className="info-details">
                                <h4>Working Hours</h4>
                                <p>{CLINIC.hours.weekdays}<br/>{CLINIC.hours.sunday}</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <FontAwesomeIcon icon={faPhone} />
                            </div>
                            <div className="info-details">
                                <h4>Phone</h4>
                                <p><a href={CLINIC.phone.href}>{CLINIC.phone.display}</a><br/>Emergency: Available 24/7</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <FontAwesomeIcon icon={faEnvelope} />
                            </div>
                            <div className="info-details">
                                <h4>Email</h4>
                                <p><a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;