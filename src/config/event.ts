/* Event configuration */
export const eventConfig = {
  maxListeners: 100,
  logEvents: true,
  errorHandling: {
    logErrors: true,
    sendAlerts: true,
    alertEmail: 'alerts@enterpriseapp.com'
  },
  throttleTime: 1000 // milliseconds
};