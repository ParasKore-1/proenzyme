const FormSubmission = require('../models/FormSubmission');

// Submit Form
const submitForm = async (req, res) => {
  try {
    const formData = req.body;
    
    // Create new form submission
    const submission = new FormSubmission(formData);
    await submission.save();

    res.status(201).json({
      message: 'Form submitted successfully',
      submission
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Form Submissions (Admin only)
const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await FormSubmission.find()
      .sort({ createdAt: -1 });
    
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Form Submission by ID
const getSubmissionById = async (req, res) => {
  try {
    const submission = await FormSubmission.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ message: 'Form submission not found' });
    }
    
    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update Form Submission Status
const updateSubmissionStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    const submission = await FormSubmission.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true }
    );
    
    if (!submission) {
      return res.status(404).json({ message: 'Form submission not found' });
    }
    
    res.json({
      message: 'Status updated successfully',
      submission
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete Form Submission
const deleteSubmission = async (req, res) => {
  try {
    const submission = await FormSubmission.findByIdAndDelete(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ message: 'Form submission not found' });
    }
    
    res.json({ message: 'Form submission deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Form Statistics
const getFormStatistics = async (req, res) => {
  try {
    const totalSubmissions = await FormSubmission.countDocuments();
    const pendingSubmissions = await FormSubmission.countDocuments({ status: 'pending' });
    const completedSubmissions = await FormSubmission.countDocuments({ status: 'completed' });
    
    const submissionsByType = await FormSubmission.aggregate([
      {
        $group: {
          _id: '$formType',
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      totalSubmissions,
      pendingSubmissions,
      completedSubmissions,
      submissionsByType
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  submitForm,
  getAllSubmissions,
  getSubmissionById,
  updateSubmissionStatus,
  deleteSubmission,
  getFormStatistics
};


