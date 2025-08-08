import { exec } from 'child_process';
import { logError } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c -b -v -f ${backupPath} ${process.env.DB_NAME}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError(`Backup failed: ${stderr}`);
      throw error;
    }
    console.log(`Backup successful: ${stdout}`);
  });
};
