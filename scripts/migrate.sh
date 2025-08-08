#!/bin/bash

# Exit on error
set -e

# Apply database migrations
echo "Applying database migrations..."
cd backend

# Run migration scripts (using a tool like Knex.js or Sequelize)
npm run migrate

# Migrations complete
echo "Database migrations applied successfully."
