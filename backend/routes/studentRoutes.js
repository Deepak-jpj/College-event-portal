const express = require('express');
const router = express.Router();
const { 
  registerForEvent, 
  getMyRegistrations, 
  cancelRegistration 
} = require('../controllers/studentController');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');

// All routes are protected and only for students
router.post('/register', protect, checkRole('student'), registerForEvent);
router.get('/my-registrations', protect, checkRole('student'), getMyRegistrations);
router.delete('/registration/:id', protect, checkRole('student'), cancelRegistration);

module.exports = router;