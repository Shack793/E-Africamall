/**
 * Phone number validation and formatting utilities
 */

/**
 * Format phone number to international format with country code
 * Assumes Ghana (+233) if no country code is present
 * @param phone - Phone number in any format
 * @returns Formatted phone number with + and country code
 */
export const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '';

  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // If already starts with country code, just add +
  if (phone.startsWith('+')) {
    return phone;
  }

  // If local format (starts with 0), replace with country code
  if (cleaned.startsWith('0')) {
    return '+233' + cleaned.substring(1);
  }

  // If no leading 0, assume it's already without country code
  return '+233' + cleaned;
};

/**
 * Validate phone number format
 * @param phone - Phone number to validate
 * @returns true if valid, false otherwise
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  if (!phone) return false;

  // Remove non-digit characters for validation
  const cleaned = phone.replace(/\D/g, '');

  // Should have at least 10 digits (Ghana has 10-11 digit numbers with country code)
  return cleaned.length >= 10;
};

/**
 * Validate email format
 * @param email - Email to validate
 * @returns true if valid, false otherwise
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param password - Password to validate
 * @returns true if valid (at least 6 characters), false otherwise
 */
export const isValidPassword = (password: string): boolean => {
  return password && password.length >= 6;
};

/**
 * Validate name (first/last name)
 * @param name - Name to validate
 * @returns true if valid (not empty, only letters and spaces), false otherwise
 */
export const isValidName = (name: string): boolean => {
  if (!name || name.trim().length === 0) return false;
  // Allow letters, spaces, hyphens, apostrophes
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  return nameRegex.test(name);
};
