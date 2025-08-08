import AWS from 'aws-sdk';
import logger from './logger';

const s3 = new AWS.S3();

export function uploadToS3(bucket: string, key: string, body: Buffer | string): Promise<AWS.S3.ManagedUpload.SendData> {
  const params = { Bucket: bucket, Key: key, Body: body };
  return s3.upload(params).promise().catch(error => {
    logger.error('S3 upload error:', error);
    throw new Error('S3 upload failed.');
  });
}

export function getFromS3(bucket: string, key: string): Promise<AWS.S3.GetObjectOutput> {
  const params = { Bucket: bucket, Key: key };
  return s3.getObject(params).promise().catch(error => {
    logger.error('S3 get error:', error);
    throw new Error('S3 get operation failed.');
  });
}