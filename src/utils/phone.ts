/* Phone utilities */
export const formatPhoneNumber = (phoneNumber: string): string => {
  try {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{1,3})(\d{1,3})(\d{1,4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phoneNumber;
  } catch (error) {
    console.error('Error in formatPhoneNumber:', error);
    throw new Error('Failed to format phone number');
  }
};
