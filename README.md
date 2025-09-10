# AhmedGPT Agent

AhmedGPT is a full AI-powered virtual developer assistant that works like a real human programmer on the host computer. It receives high-level commands, researches and plans the required steps, generates code, runs commands, and manages projects to deliver a ready-to-use application.

**⚠️ Warning: This application can execute arbitrary code on your machine. Always run it in a sandboxed environment (like a VM) and review all task plans carefully before execution. Use at your own risk.**

## ✨ Core Features

- **Desktop App Interface (Electron + React):** A simple UI to provide commands and monitor progress.
- **AI-Powered Task Planning:** Integrates with LLMs (like GPT-4/5) to turn high-level requests into executable JSON plans.
- **Automated Execution:** A Node.js runner executes commands, writes files, and manages project scaffolding.
- **Safety First:**
    - **Dry-Run Mode:** Enabled by default to simulate execution without making any actual changes.
    - **Whitelist Enforcement:** Restricts file access and application execution to user-defined safe lists.
    - **Git Snapshots:** Automatically creates a backup branch before starting a task.
- **3D/AR Ready:** Includes example task plans for scaffolding modern web projects with 3D support.

## 📂 Project Structure

```
ahmedgpt-agent/
├── app-electron/     # React + Electron desktop UI
├── backend/          # Express backend with LLM integration
├── agent-runner/     # Task runner (Node.js)
├── configs/          # config.example, .env files
├── scripts/          # setup.sh, start-dev.sh
├── examples/         # Sample task.json files
├── logs/             # Persistent logs for tasks
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) (v9.x or later)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ahmedgpt-agent
```

### 2. Configure Environment Variables

Copy the example configuration file to a new `.env` file in the root directory.

```bash
cp configs/config.example .env
```

Now, open the `.env` file and add your configurations:

- **`OPENAI_API_KEY`**: Your secret API key from OpenAI.
- **`WHITELIST_PATHS`**: **Crucial for security.** An absolute path to the directory where you want the agent to work (e.g., `/home/user/dev-projects`).
- Review other settings like `DRY_RUN` and `AUTO_GIT_BACKUP`.

### 3. Install Dependencies

The provided setup script will install dependencies for all services (root, backend, runner, and frontend).

```bash
sh scripts/setup.sh
```

## 🏃‍♀️ How to Run

### Dry-Run Mode (Default & Recommended)

By default, the agent runs in **Dry-Run Mode**. It will print the actions it *would* take to the console without modifying your system. This is perfect for reviewing a task plan's safety and correctness.

1.  **Start all services:**
    ```bash
    sh scripts/start-dev.sh
    ```
    This will concurrently start the backend server, the agent runner (in idle mode), and the Electron UI.

2.  **Submit a Task:**
    - The Electron app will open.
    - Enter a high-level command (e.g., "build me a blog with Next.js").
    - Click "Start Task".

3.  **Monitor the Output:**
    - The backend will receive the request, log it, and (in a full implementation) generate a plan.
    - The `agent-runner` will load the `examples/task.json` file and simulate its execution in its console window.

### Full Execution Mode (Use with Extreme Caution)

**⚠️ DANGER:** Disabling Dry-Run mode allows the agent to execute commands and write files on your system. **Only do this if you fully understand the risks and have reviewed the task plan.**

1.  **Disable Dry-Run Mode:**
    - Open your `.env` file.
    - Change `DRY_RUN=true` to `DRY_RUN=false`.

2.  **Run the application:**
    - Start the services as before: `sh scripts/start-dev.sh`.
    - Submit a task through the UI.

3.  **Supervise:**
    - Closely monitor the `agent-runner`'s console output to see the results of live command execution.

## 🔒 Security Checklist

- **[ ] Run in a Virtual Machine:** Always run this application inside a dedicated, sandboxed virtual machine to isolate it from your main operating system.
- **[ ] Review Task Plans:** Before executing in live mode, always inspect the generated `task.json` or the console output from a dry run. Ensure no malicious or destructive commands are present.
- **[ ] Configure Whitelists:** Set `WHITELIST_PATHS` and `WHITELIST_APPS` in your `.env` file to strictly limit where the agent can operate.
- **[ ] Use Git Backups:** Keep `AUTO_GIT_BACKUP=true` to ensure you can easily revert any changes the agent makes.

## ⚙️ How It Works

1.  **UI (`app-electron`)**: The user submits a high-level command. The UI sends this to the backend.
2.  **Backend (`backend`)**:
    - Receives the request at the `/tasks` endpoint.
    - (Future) Interfaces with an LLM (e.g., GPT-5) to break down the command into a structured JSON task plan.
    - Adds the task plan to a queue.
3.  **Runner (`agent-runner`)**:
    - Picks up a task from the queue.
    - Reads the JSON plan and executes each step sequentially.
    - Respects the `DRY_RUN` flag and security whitelists.
    - Logs all actions and outcomes.
