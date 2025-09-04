const express = require('express');
const { body } = require('express-validator');
const { submitForm } = require('../controllers/formController');

const router = express.Router();

// Validation middleware
const formValidation = [
  body('formType').isIn(['product_inquiry', 'contact_form', 'callback_request']).withMessage('Invalid form type'),
  body('companyName').trim().notEmpty().withMessage('Company name is required'),
  body('contactName').trim().notEmpty().withMessage('Contact name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').optional().trim(),
  body('title').optional().trim(),
  body('city').optional().trim(),
  body('postalCode').optional().trim(),
  body('continent').optional().trim(),
  body('companyDescription').optional().trim(),
  body('comments').optional().trim(),
  body('usingSimilarProduct').optional().isIn(['Yes', 'No']).withMessage('Invalid option'),
  body('productInterest').optional().trim()
];

// Submit form
router.post('/submit', formValidation, submitForm);

module.exports = router;


