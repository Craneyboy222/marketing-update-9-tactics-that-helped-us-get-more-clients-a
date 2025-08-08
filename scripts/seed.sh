#!/bin/bash

# Exit on error
set -e

# Seed database with initial data
echo "Seeding database..."
cd backend

# Run seed scripts (using a tool like Knex.js or Sequelize)
npm run seed

# Seeding complete
echo "Database seeded successfully."
