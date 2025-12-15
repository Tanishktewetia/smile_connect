// Frontend API service for form submissions
const API_BASE_URL = 'http://localhost:5000/api';

export const submitAppointmentForm = async (formData, formType = 'contact_page') => {
    try {
        const payload = {
            ...formData,
            form_type: formType,
            time: formData.time || formData.timeSlot  // Handle both 'time' and 'timeSlot' field names
        };

        // Remove timeSlot if it exists to avoid duplication
        delete payload.timeSlot;

        const response = await fetch(`${API_BASE_URL}/appointments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to submit form');
        }

        return {
            success: true,
            message: data.message || 'Appointment booked successfully!',
            data: data.data
        };

    } catch (error) {
        return {
            success: false,
            message: error.message || 'An error occurred while submitting the form'
        };
    }
};

export const getAppointments = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/appointments`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch appointments');
        }

        return {
            success: true,
            data: data.data
        };

    } catch (error) {
        return {
            success: false,
            message: error.message || 'An error occurred'
        };
    }
};
