#!/bin/bash

# Exit on error
set -e

# Update and install necessary packages
echo "Updating system packages..."
sudo apt-get update && sudo apt-get upgrade -y

# Install Node.js and npm
echo "Installing Node.js and npm..."
curl -fsSL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
echo "Installing PostgreSQL..."
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
echo "Installing AWS CLI..."
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend && npm install

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd ../frontend && npm install

# Setup complete
echo "Setup complete."
