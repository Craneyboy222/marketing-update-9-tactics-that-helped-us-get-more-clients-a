import { exec } from 'child_process';

export class BackupService {
  async backupDatabase() {
    const command = 'pg_dump -U postgres -d mydatabase > backup.sql';
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw error;
      }
      console.log('Database backup completed successfully.');
    });
  }
}