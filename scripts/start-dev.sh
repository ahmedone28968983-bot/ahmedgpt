#!/bin/bash
set -e

# Check if node_modules exists in the root, suggesting setup has been run
if [ ! -d "node_modules" ]; then
    echo "Root node_modules not found. Please run 'sh scripts/setup.sh' first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "ERROR: .env file not found."
    echo "Please copy 'configs/config.example' to '.env' and configure it before running."
    exit 1
fi

# Export environment variables from .env file for the current shell
# This makes variables like DRY_RUN available to the runner process
export $(grep -v '^#' .env | xargs)

echo "--- Starting all services in development mode ---"
echo "Press Ctrl+C to stop all services."

# Use the concurrently binary from the root node_modules
./node_modules/.bin/concurrently --names "BACKEND,RUNNER,FRONTEND" -c "bgBlue.bold,bgMagenta.bold,bgGreen.bold" \
  "npm run dev --workspace=backend" \
  "npm run dev --workspace=agent-runner" \
  "npm run dev --workspace=app-electron"
