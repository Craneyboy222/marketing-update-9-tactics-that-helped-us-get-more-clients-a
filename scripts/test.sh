#!/bin/bash

# Exit on error
set -e

# Run frontend tests
echo "Running frontend tests..."
cd frontend && npm test

# Run backend tests
echo "Running backend tests..."
cd ../backend && npm test

# Tests complete
echo "All tests passed."
