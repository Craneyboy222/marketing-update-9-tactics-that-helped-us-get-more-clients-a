#!/bin/bash

# Exit on error
set -e

# Build frontend assets
echo "Building frontend..."
cd frontend && npm run build

# Build backend (if applicable, e.g., transpiling)
echo "Building backend..."
cd ../backend && npm run build

# Build complete
echo "Build process complete."
