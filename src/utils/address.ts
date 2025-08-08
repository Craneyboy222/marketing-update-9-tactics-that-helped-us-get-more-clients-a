/* Address utilities */
export const isValidAddress = (address: { street: string; city: string; zip: string; }): boolean => {
  try {
    const { street, city, zip } = address;
    return street.trim() !== '' && city.trim() !== '' && /^[0-9]{5}(?:-[0-9]{4})?$/.test(zip);
  } catch (error) {
    console.error('Error in isValidAddress:', error);
    throw new Error('Failed to validate address');
  }
};
