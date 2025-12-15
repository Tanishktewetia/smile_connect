const express = require('express');
const router = express.Router();
const { submitAppointment, getAppointments } = require('../handlers/appointmentHandler');

// POST - Submit appointment/contact form
router.post('/', submitAppointment);

// GET - Retrieve all appointments
router.get('/', getAppointments);

module.exports = router;
