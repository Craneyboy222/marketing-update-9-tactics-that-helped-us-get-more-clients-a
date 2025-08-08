/* Form configuration */
export const formConfig = {
  validation: {
    requiredMessage: 'This field is required.',
    emailFormatMessage: 'Please enter a valid email address.',
    maxLengthMessage: (field: string, max: number) => `${field} cannot exceed ${max} characters.`
  },
  debounceTime: 300 // milliseconds
};