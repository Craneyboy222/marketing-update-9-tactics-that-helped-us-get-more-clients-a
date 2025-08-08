import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export class FileService {
  async uploadFile(fileName: string, fileContent: Buffer) {
    try {
      const params = {
        Bucket: 'your_bucket_name',
        Key: fileName,
        Body: fileContent,
      };
      const data = await s3.upload(params).promise();
      console.log('File uploaded:', data.Location);
      return data.Location;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw new Error('Error uploading file');
    }
  }

  async deleteFile(fileName: string) {
    try {
      const params = {
        Bucket: 'your_bucket_name',
        Key: fileName,
      };
      await s3.deleteObject(params).promise();
      console.log('File deleted:', fileName);
    } catch (error) {
      console.error('Error deleting file:', error);
      throw new Error('Error deleting file');
    }
  }
}