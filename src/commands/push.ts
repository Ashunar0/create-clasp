import * as p from "@clack/prompts";
import { resolve } from "node:path";
import { exists } from "../utils/fs.js";
import { spawnAsync } from "../utils/exec.js";

export async function push(): Promise<void> {
  const projectDir = process.cwd();

  // Validate project structure
  const claspPath = resolve(projectDir, ".clasp.json");
  const tsconfigPath = resolve(projectDir, "tsconfig.json");

  if (!(await exists(claspPath))) {
    p.log.error(
      ".clasp.json not found. Are you in a create-clasp project directory?"
    );
    process.exit(1);
  }

  if (!(await exists(tsconfigPath))) {
    p.log.error(
      "tsconfig.json not found. Are you in a create-clasp project directory?"
    );
    process.exit(1);
  }

  const spinner = p.spinner();

  try {
    // Build first
    spinner.start("Compiling TypeScript...");
    await spawnAsync("npx", ["tsc"], { cwd: projectDir });
    spinner.stop("Build completed.");

    // Push to GAS
    spinner.start("Pushing to Google Apps Script...");
    await spawnAsync("clasp", ["push"], { cwd: projectDir });
    spinner.stop("Push completed.");

    p.log.success("Successfully pushed to Google Apps Script!");
  } catch (error) {
    spinner.stop("Failed.");
    if (error instanceof Error) {
      p.log.error(error.message);
    }
    process.exit(1);
  }
}
