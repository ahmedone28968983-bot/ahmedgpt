const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// In a real app, you'd have a more robust queuing system.
// For now, we'll just log the task and maybe write it to a file.
const tasksLogPath = path.join(__dirname, '../../logs/tasks.log');

// POST /tasks
// Receives a new task from the UI
router.post('/', (req, res) => {
  const taskPlan = req.body;

  console.log('Received new task plan:', JSON.stringify(taskPlan, null, 2));

  // For now, we'll just log it. A real implementation would trigger the agent-runner.
  const logEntry = `[${new Date().toISOString()}] New Task Received: ${JSON.stringify(taskPlan)}\n`;
  fs.appendFileSync(tasksLogPath, logEntry);

  // Here you would typically add the task to a queue and trigger the agent-runner
  // For example: triggerRunner(taskPlan);

  res.status(201).json({
    message: 'Task received and logged. Pending execution.',
    taskId: taskPlan.taskId || `task-${Date.now()}`
  });
});

// GET /tasks
// Optional: To view status or history
router.get('/', (req, res) => {
    res.send('This endpoint is for posting tasks. Use POST to submit a task plan.');
});

module.exports = router;
