-- Dentalist Dental Clinic - Appointment & Contact Form Schema
-- PostgreSQL Schema for Supabase
-- Single table for both contact and appointment form submissions

CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(500),
    service VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    time VARCHAR(20) NOT NULL,
    message TEXT,
    form_type VARCHAR(50) NOT NULL DEFAULT 'contact_page',
    status VARCHAR(50) DEFAULT 'new',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX idx_appointments_email ON appointments(email);
CREATE INDEX idx_appointments_created_at ON appointments(created_at DESC);
