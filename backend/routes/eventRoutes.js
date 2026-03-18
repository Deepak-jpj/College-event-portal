const express = require('express');
const router = express.Router();
const { 
  getAllEvents, 
  getEventById, 
  createEvent, 
  updateEvent, 
  deleteEvent 
} = require('../controllers/eventController');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');

// Public routes
router.get('/', getAllEvents);
router.get('/:id', getEventById);

// Protected routes (Faculty and Admin only)
router.post('/', protect, checkRole('faculty', 'admin'), createEvent);
router.put('/:id', protect, checkRole('faculty', 'admin'), updateEvent);
router.delete('/:id', protect, checkRole('faculty', 'admin'), deleteEvent);

module.exports = router;