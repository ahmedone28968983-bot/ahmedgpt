import React, { useState } from 'react';
import './App.css';

// This is a mock of the AI planning stage.
// In the real app, the user's text would be sent to the backend,
// and the LLM would generate this JSON plan.
const generateMockTaskPlan = (userInput) => {
  return {
    taskId: `task-${Date.now()}`,
    description: userInput,
    steps: [
      {
        type: "run_cmd",
        cmd: "echo 'Starting task...'",
        cwd: "/home/ahmed/projects"
      },
      {
        type: "create_file",
        path: "/home/ahmed/projects/ahmedgpt-test-project/README.md",
        content: `# ${userInput}`
      },
      {
        type: "git_commit",
        msg: "Initial scaffold from AhmedGPT"
      }
    ]
  };
};

function App() {
  const [userInput, setUserInput] = useState('Build me a simple website');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('Sending task to backend...');

    const taskPlan = generateMockTaskPlan(userInput);

    try {
      const response = await fetch('http://localhost:3001/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskPlan),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setStatusMessage(`Task submitted successfully! Backend says: "${result.message}"`);
    } catch (error) {
      setStatusMessage(`Error: ${error.message}`);
      console.error('Failed to submit task:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>AhmedGPT</h1>
        <p>Your AI Virtual Developer</p>
      </header>
      <main>
        <form onSubmit={handleSubmit}>
          <label htmlFor="task-input">Enter your high-level request:</label>
          <textarea
            id="task-input"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows="5"
          />
          <button type="submit">Start Task</button>
        </form>
        {statusMessage && <p className="status-message">{statusMessage}</p>}
      </main>
    </div>
  );
}

export default App;
