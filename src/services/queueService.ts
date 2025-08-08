import * as Bull from 'bull';

const jobQueue = new Bull('jobQueue');

export class QueueService {
  async addJob(jobData: any) {
    try {
      const job = await jobQueue.add(jobData);
      console.log('Job added:', job.id);
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw new Error('Error adding job to queue');
    }
  }

  async processJobs() {
    jobQueue.process(async (job) => {
      try {
        console.log('Processing job:', job.id);
        // Process job
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });
  }
}