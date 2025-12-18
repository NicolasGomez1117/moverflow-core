/**
 * Validate an email address
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate a phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone number is valid
 */
export const isValidPhone = (phone) => {
  // Basic validation for US phone numbers
  const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  return phoneRegex.test(phone);
};

/**
 * Check if a string is empty or only whitespace
 * @param {string} str - String to check
 * @returns {boolean} True if string is empty or only whitespace
 */
export const isEmpty = (str) => {
  return !str || str.trim() === '';
};

/**
 * Validate a required field
 * @param {any} value - Value to validate
 * @returns {boolean} True if value is not empty
 */
export const isRequired = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return !isEmpty(value);
  return true;
};

/**
 * Validate a form object
 * @param {Object} formData - Form data to validate
 * @param {Object} validationRules - Validation rules
 * @returns {Object} Object with errors
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    
    // Check required rule
    if (rules.required && !isRequired(formData[field])) {
      errors[field] = 'This field is required';
      return;
    }
    
    // Skip other validations if field is empty and not required
    if (!formData[field] && !rules.required) return;
    
    // Check email rule
    if (rules.email && !isValidEmail(formData[field])) {
      errors[field] = 'Please enter a valid email address';
    }
    
    // Check phone rule
    if (rules.phone && !isValidPhone(formData[field])) {
      errors[field] = 'Please enter a valid phone number';
    }
    
    // Check minLength rule
    if (rules.minLength && formData[field].length < rules.minLength) {
      errors[field] = `Must be at least ${rules.minLength} characters`;
    }
    
    // Check maxLength rule
    if (rules.maxLength && formData[field].length > rules.maxLength) {
      errors[field] = `Must be no more than ${rules.maxLength} characters`;
    }
    
    // Check custom validation rule
    if (rules.validate && typeof rules.validate === 'function') {
      const customError = rules.validate(formData[field], formData);
      if (customError) {
        errors[field] = customError;
      }
    }
  });
  
  return errors;
};
