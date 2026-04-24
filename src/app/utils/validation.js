// Validation utility functions for UniEvent

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

export const validateForm = (formData, fields) => {
  const errors = {};

  fields.forEach(field => {
    if (field.required && !validateRequired(formData[field.name])) {
      errors[field.name] = `${field.label} is required`;
    } else if (field.name === 'email' && formData.email && !validateEmail(formData.email)) {
      errors.email = 'Invalid email format';
    } else if (field.name === 'password' && formData.password && !validatePassword(formData.password)) {
      errors.password = 'Password must be at least 8 characters';
    } else if (field.name === 'phone' && formData.phone && !validatePhone(formData.phone)) {
      errors.phone = 'Phone must be 10 digits';
    }
  });

  return errors;
};
