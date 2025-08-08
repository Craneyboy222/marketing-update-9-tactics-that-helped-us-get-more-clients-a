/* Backup configuration */
export const backupConfig = {
  schedule: '0 2 * * *', // daily at 2 AM
  retentionPeriod: 30, // days to keep backups
  storageLocation: 's3://enterprise-app-backups',
  encryption: true,
  maxBackupSize: '10GB',
  notificationEmail: 'admin@enterpriseapp.com'
};