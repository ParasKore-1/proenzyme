const express = require('express');
const { adminAuth } = require('../middleware/auth');
const {
  getAllSubmissions,
  getSubmissionById,
  updateSubmissionStatus,
  deleteSubmission,
  getFormStatistics
} = require('../controllers/formController');

const router = express.Router();

// All routes require admin authentication
router.use(adminAuth);

// Get all form submissions
router.get('/submissions', getAllSubmissions);

// Get form submission by ID
router.get('/submissions/:id', getSubmissionById);

// Update submission status
router.patch('/submissions/:id/status', updateSubmissionStatus);

// Delete submission
router.delete('/submissions/:id', deleteSubmission);

// Get form statistics
router.get('/statistics', getFormStatistics);

module.exports = router;


