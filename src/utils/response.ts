export const successResponse = (res, data, message = 'Request successful') => {
  return res.status(200).json({
    status: 'success',
    data,
    message
  });
};

export const errorResponse = (res, error, statusCode = 500) => {
  return res.status(statusCode).json({
    status: 'error',
    message: error.message || 'An error occurred'
  });
};