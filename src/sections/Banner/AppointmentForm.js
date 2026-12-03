import React, { useState } from 'react';
import './AppointmentForm.scss';
import Notification from '../../components/Notification/Notification';
import { submitAppointmentForm } from '../../services/appointmentService';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        timeSlot: '',
        date: '',
        message: ''
    });

    const services = [
        'Teeth Whitening',
        'Root Canal',
        'Dental Implants',
        'Crowns & Bridges',
        'Orthodontics',
        'Cleaning & Checkup'
    ];

    // Generate time slots from 10:00 AM to 8:00 PM with 30-minute intervals
    const generateTimeSlots = () => {
        const slots = [];
        let hour = 10;
        let minute = 0;
        const endHour = 20; // 8 PM in 24-hour format

        while (hour < endHour || (hour === endHour && minute === 0)) {
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
            const timeString = `${displayHour}:${minute === 0 ? '00' : '30'} ${ampm}`;
            slots.push(timeString);

            minute += 30;
            if (minute === 60) {
                minute = 0;
                hour += 1;
            }
        }

        return slots;
    };

    const timeSlots = generateTimeSlots();

    const [notification, setNotification] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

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
        setIsSubmitting(true);
        const result = await submitAppointmentForm(formData, 'banner_form');
        
        if (result.success) {
            setNotification({
                message: result.message,
                type: 'success'
            });
            // Reset form
            setFormData({
                name: '',
                email: '',
                phone: '',
                service: '',
                timeSlot: '',
                date: '',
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
        <div className="appointment-form-container">
            {notification && (
                <Notification 
                    message={notification.message} 
                    type={notification.type}
                />
            )}
            <form className="appointment-form" onSubmit={handleSubmit}>
                <h3>Book Appointment</h3>

                <div className="form-row">
                    <div className="form-group">
                        <input
                            aria-label="Your Name"
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            aria-label="Email Address"
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <input
                            aria-label="Phone Number"
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <select
                            aria-label="Select service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Service</option>
                            {services.map((service, index) => (
                                <option key={index} value={service}>
                                    {service}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <select
                            aria-label="Select time slot"
                            name="timeSlot"
                            value={formData.timeSlot}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Time Slot</option>
                            {timeSlots.map((slot, index) => (
                                <option key={index} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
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

                <div className="form-group full-width">
                    <textarea
                            aria-label="Additional Message or Notes"
                        name="message"
                        placeholder="Additional Message or Notes"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Book Now'}
                </button>
            </form>
        </div>
    );
};

export default AppointmentForm;
