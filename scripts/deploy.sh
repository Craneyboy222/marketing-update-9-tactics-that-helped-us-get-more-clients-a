#!/bin/bash

# Exit on error
set -e

# Build frontend assets
echo "Building frontend..."
cd frontend && npm run build

# Deploy to AWS S3
aws s3 sync build/ s3://your-s3-bucket-name --delete

# Deploy backend to AWS EC2
cd ../backend

# SSH into EC2 instance and pull latest code
echo "Deploying backend to EC2..."
ssh -i "your-key.pem" ec2-user@your-ec2-instance "cd /path/to/your/app && git pull && npm install && pm2 restart all"

# Deployment complete
echo "Deployment complete."
