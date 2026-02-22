const { body, validationResult } = require('express-validator');

// Validation chain for procurement
const procurementValidation = [
  body('produceName')
    .matches(/^[a-zA-Z0-9\s]+$/)
    .withMessage('Produce name must be alphanumeric')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Produce name cannot be empty'),
  
  body('produceType')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Produce type must contain only alphabetic characters')
    .isLength({ min: 2 })
    .withMessage('Produce type must be at least 2 characters'),
  
  body('date')
    .isISO8601()
    .withMessage('Date must be a valid date in YYYY-MM-DD format'),
  
  body('time')
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('Time must be in HH:MM format (24-hour)'),
  
  body('tonnage')
    .isInt({ min: 100 })
    .withMessage('Tonnage must be a number with minimum 100 kg'),
  
  body('cost')
    .isInt({ min: 10000 })
    .withMessage('Cost must be a number with minimum 5 digits (10,000+)'),
  
  body('dealerName')
    .isLength({ min: 2 })
    .withMessage('Dealer name must be at least 2 characters')
    .matches(/^[a-zA-Z0-9\s]+$/)
    .withMessage('Dealer name must be alphanumeric'),
  
  body('branch')
    .isIn(['Maganjo', 'Matugga'])
    .withMessage('Branch must be either Maganjo or Matugga'),
  
  body('contact')
    .matches(/^\+2567\d{8}$/)
    .withMessage('Contact must be valid Ugandan format: +2567XXXXXXXX'),
  
  body('sellingPrice')
    .isNumeric()
    .withMessage('Selling price must be numeric')
    .custom(value => value > 0)
    .withMessage('Selling price must be positive')
];

// Validation for cash sale
const cashSaleValidation = [
  body('produceName')
    .notEmpty()
    .withMessage('Produce name is required'),
  
  body('tonnage')
    .isNumeric()
    .withMessage('Tonnage must be numeric')
    .custom(value => value > 0)
    .withMessage('Tonnage must be positive'),
  
  body('amountPaid')
    .isInt({ min: 10000 })
    .withMessage('Amount paid must be at least 10,000 UgX'),
  
  body('buyerName')
    .isLength({ min: 2 })
    .withMessage('Buyer name must be at least 2 characters')
    .matches(/^[a-zA-Z0-9\s]+$/)
    .withMessage('Buyer name must be alphanumeric'),
  
  body('salesAgentName')
    .isLength({ min: 2 })
    .withMessage('Sales agent name must be at least 2 characters')
    .matches(/^[a-zA-Z0-9\s]+$/)
    .withMessage('Sales agent name must be alphanumeric'),
  
  body('date')
    .isISO8601()
    .withMessage('Date must be valid'),
  
  body('time')
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('Time must be in HH:MM format')
];

// Validation for credit sale
const creditSaleValidation = [
  ...cashSaleValidation,
  
  body('buyerName')
    .isLength({ min: 2 })
    .withMessage('Buyer name must be at least 2 characters'),
  
  body('nationalId')
    .matches(/^(CM|CF|cm|cf)[0-9A-Z]{12}$/)
    .withMessage('NIN must be 14 characters: CM/CF + 12 alphanumeric'),
  
  body('location')
    .isLength({ min: 2 })
    .withMessage('Location must be at least 2 characters'),
  
  body('contacts')
    .matches(/^\+2567\d{8}$/)
    .withMessage('Contacts must be valid Ugandan format: +2567XXXXXXXX'),
  
  body('amountDue')
    .isInt({ min: 10000 })
    .withMessage('Amount due must be at least 10,000 UgX'),
  
  body('dueDate')
    .isISO8601()
    .withMessage('Due date must be valid'),
  
  body('dispatchDate')
    .isISO8601()
    .withMessage('Dispatch date must be valid')
];

// Middleware to handle validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

module.exports = {
  procurementValidation,
  cashSaleValidation,
  creditSaleValidation,
  validate
};