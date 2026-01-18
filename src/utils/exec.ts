import { exec as execCallback, spawn } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(execCallback);

export async function exec(
  command: string,
  options?: { cwd?: string }
): Promise<{ stdout: string; stderr: string }> {
  return execAsync(command, { cwd: options?.cwd });
}

export function spawnAsync(
  command: string,
  args: string[],
  options?: { cwd?: string }
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options?.cwd,
      stdio: "inherit",
      shell: true,
    });

    child.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });

    child.on("error", reject);
  });
}
