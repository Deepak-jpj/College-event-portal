const Event = require('../models/Event');
const Registration = require('../models/Registration');

// Get faculty's own events
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id }).sort({ date: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get registrations for specific event
const getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is the organizer
    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view registrations' });
    }

    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('student', 'name email department rollNumber')
      .sort({ registrationDate: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark attendance
const markAttendance = async (req, res) => {
  try {
    const { registrationId } = req.params;
    const { status } = req.body;

    const registration = await Registration.findById(registrationId).populate('event');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    // Check if user is the event organizer
    if (registration.event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    registration.status = status;
    await registration.save();

    res.json({ message: 'Attendance updated successfully', registration });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMyEvents, getEventRegistrations, markAttendance };