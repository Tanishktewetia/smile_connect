const supabase = require('../utils/supabaseClient');

// Handle appointment/contact form submission
const submitAppointment = async (req, res) => {
    try {
        const { name, email, phone, address, service, date, time, message, form_type } = req.body;

        // Validate required fields
        if (!name || !email || !phone || !service || !date || !time) {
            return res.status(400).json({
                success: false,
                message: 'Please fill in all required fields'
            });
        }

        // Insert into Supabase
        const { data, error } = await supabase
            .from('appointments')
            .insert({
                name,
                email,
                phone,
                address: address || null,
                service,
                date,
                time,
                message: message || null,
                form_type: form_type || 'contact_page',
                status: 'new',
                is_read: false
            })
            .select();

        if (error) {
            console.error('Supabase error:', error);
            
            // Check if it's a permission error
            if (error.code === '42501') {
                return res.status(403).json({
                    success: false,
                    message: 'Database permission error. Please contact support.',
                    error: 'RLS policy not configured'
                });
            }
            
            return res.status(400).json({
                success: false,
                message: 'Failed to submit form. Please try again.',
                error: error.message
            });
        }

        return res.status(201).json({
            success: true,
            message: 'Appointment booked successfully! We will contact you soon.',
            data: data[0]
        });

    } catch (error) {
        console.error('Server error:', error);
        return res.status(500).json({
            success: false,
            message: 'An error occurred. Please try again later.'
        });
    }
};

// Get all appointments (for admin)
const getAppointments = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Failed to fetch appointments'
            });
        }

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        console.error('Server error:', error);
        return res.status(500).json({
            success: false,
            message: 'An error occurred'
        });
    }
};

module.exports = {
    submitAppointment,
    getAppointments
};
