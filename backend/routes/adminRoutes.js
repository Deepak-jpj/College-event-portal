const express = require('express');
const router = express.Router();
const { 
  getAllUsers, 
  updateUser, 
  deleteUser, 
  getDashboardStats,
  getAllRegistrations 
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');

// All routes are protected and only for admin
router.get('/users', protect, checkRole('admin'), getAllUsers);
router.put('/users/:id', protect, checkRole('admin'), updateUser);
router.delete('/users/:id', protect, checkRole('admin'), deleteUser);
router.get('/stats', protect, checkRole('admin'), getDashboardStats);
router.get('/registrations', protect, checkRole('admin'), getAllRegistrations);

module.exports = router;