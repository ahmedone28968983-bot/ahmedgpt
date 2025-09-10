const fs = require('fs-extra');
const path = require('path');
const { execa } = require('execa');

// --- Configuration ---
// In a real app, this would come from a config file or environment variables.
// See `configs/config.example`.
const config = {
  DRY_RUN: process.env.DRY_RUN === 'true' || true, // Default to dry-run
  WHITELIST_PATHS: ['/home/ahmed/projects'], // Example, needs robust implementation
  AUTO_GIT_BACKUP: true,
};

const log = (message) => console.log(`[Runner] ${message}`);

// --- Security Placeholders ---
async function performGitSnapshot(cwd) {
  if (!config.AUTO_GIT_BACKUP) return;
  log('--- Performing Git Snapshot (Placeholder) ---');
  // In a real implementation:
  // 1. Check if 'cwd' is a git repository.
  // 2. Create a snapshot branch, e.g., `snapshot-before-task-XYZ`.
  // await execa('git', ['checkout', '-b', `snapshot-${Date.now()}`], { cwd });
  log(`Would create snapshot branch in: ${cwd}`);
  log('-------------------------------------------');
}

function isPathSafe(filePath) {
    log(`--- Verifying path safety (Placeholder) for: ${filePath} ---`);
    // In a real implementation:
    // 1. Normalize the path.
    // 2. Check if it's within any of the WHITELIST_PATHS.
    // const isSafe = config.WHITELIST_PATHS.some(p => path.resolve(filePath).startsWith(path.resolve(p)));
    // if (!isSafe) throw new Error(`Path is not whitelisted: ${filePath}`);
    log('Path is considered safe for this dry run.');
    return true;
}

// --- Step Executors ---
async function executeRunCmd(step) {
  const { cmd, cwd } = step;
  const [command, ...args] = cmd.split(' ');

  log(`Executing command: ${cmd} in ${cwd}`);

  // Security Check
  isPathSafe(cwd);

  if (config.DRY_RUN) {
    log(`[DRY RUN] Would execute: \`${command} ${args.join(' ')}\` in ${cwd}`);
  } else {
    try {
      const { stdout, stderr } = await execa(command, args, { cwd });
      log(`stdout: ${stdout}`);
      if (stderr) log(`stderr: ${stderr}`);
    } catch (error) {
      console.error(`Error executing command: ${cmd}`);
      throw error;
    }
  }
}

async function executeCreateFile(step) {
  const { path: filePath, content } = step;
  log(`Creating file: ${filePath}`);

  // Security Check
  isPathSafe(filePath);

  if (config.DRY_RUN) {
    log(`[DRY RUN] Would create file at ${filePath} with content:\n---\n${content}\n---`);
  } else {
    try {
      await fs.ensureDir(path.dirname(filePath));
      await fs.writeFile(filePath, content);
      log(`Successfully created ${filePath}`);
    } catch (error) {
      console.error(`Error creating file: ${filePath}`);
      throw error;
    }
  }
}

// --- Main Execution Logic ---
async function run(taskPlan) {
  log(`Starting task: "${taskPlan.description}"`);
  log(`Mode: ${config.DRY_RUN ? 'DRY RUN' : 'LIVE EXECUTION'}`);

  const mainCwd = taskPlan.steps[0]?.cwd || process.cwd();
  await performGitSnapshot(mainCwd);

  for (const step of taskPlan.steps) {
    log(`\n--- Executing Step: ${step.type} ---`);
    try {
      switch (step.type) {
        case 'run_cmd':
          await executeRunCmd(step);
          break;
        case 'create_file':
          await executeCreateFile(step);
          break;
        // case 'git_commit':
        //   await executeGitCommit(step);
        //   break;
        default:
          log(`Unknown step type: ${step.type}. Skipping.`);
      }
      log('--- Step Complete ---');
    } catch (error) {
      console.error(`Failed to execute step: ${JSON.stringify(step)}`, error);
      log('Aborting task due to error.');
      return; // Stop execution on failure
    }
  }

  log('\nTask finished successfully.');
}

// --- Entry Point ---
async function main() {
  // This runner is started with a task plan.
  // In a real system, it would receive this from the backend queue.
  // For this example, we'll read it from the `examples` directory.
  const exampleTaskPath = path.join(__dirname, '../examples/task.json');

  try {
    const taskPlan = await fs.readJson(exampleTaskPath);
    await run(taskPlan);
  } catch (error) {
    console.error('Failed to load or run task plan.', error);
  }
}

if (require.main === module) {
  main();
}

module.exports = { run };
