const express = require('express');
const router = express.Router();
const { submitAppointment, getAppointments } = require('../handlers/appointmentHandler');
const requireAdmin = require('../middleware/requireAdmin');

// POST - Submit appointment/contact form (public)
router.post('/', submitAppointment);

// GET - Retrieve all appointments (admin only: returns patient personal data)
router.get('/', requireAdmin, getAppointments);

module.exports = router;
