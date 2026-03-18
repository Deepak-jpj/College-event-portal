const Registration = require('../models/Registration');
const Event = require('../models/Event');

// Register for event
const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const studentId = req.user._id;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if event is full
    if (event.currentParticipants >= event.maxParticipants) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({ event: eventId, student: studentId });
    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Create registration
    const registration = await Registration.create({
      event: eventId,
      student: studentId,
      studentName: req.user.name,
      studentEmail: req.user.email
    });

    // Update event participants count
    event.currentParticipants += 1;
    await event.save();

    res.status(201).json({ message: 'Successfully registered for event', registration });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student's registered events
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ student: req.user._id })
      .populate('event')
      .sort({ registrationDate: -1 });
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel registration
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    // Check if user owns this registration
    if (registration.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Update event participants count
    const event = await Event.findById(registration.event);
    if (event) {
      event.currentParticipants -= 1;
      await event.save();
    }

    await Registration.findByIdAndDelete(req.params.id);

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerForEvent, getMyRegistrations, cancelRegistration };