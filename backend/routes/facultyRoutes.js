const express = require('express');
const router = express.Router();
const { 
  getMyEvents, 
  getEventRegistrations, 
  markAttendance 
} = require('../controllers/facultyController');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');

// All routes are protected and only for faculty
router.get('/my-events', protect, checkRole('faculty'), getMyEvents);
router.get('/event/:eventId/registrations', protect, checkRole('faculty'), getEventRegistrations);
router.put('/attendance/:registrationId', protect, checkRole('faculty'), markAttendance);

module.exports = router;