#!/bin/bash
set -e

echo "--- Installing root dependencies ---"
npm install

echo "--- Installing backend dependencies ---"
cd backend
npm install
cd ..

echo "--- Installing agent-runner dependencies ---"
cd agent-runner
npm install
cd ..

echo "--- Installing app-electron dependencies ---"
cd app-electron
npm install
cd ..

echo "--- Setup complete! ---"
echo "Next, copy 'configs/config.example' to '.env' and fill in your details."
echo "Then run 'sh scripts/start-dev.sh' to start the application."
