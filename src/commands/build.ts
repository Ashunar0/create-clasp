import * as p from "@clack/prompts";
import { resolve } from "node:path";
import { exists } from "../utils/fs.js";
import { spawnAsync } from "../utils/exec.js";

export async function build(): Promise<void> {
  const projectDir = process.cwd();

  // Validate project structure
  const tsconfigPath = resolve(projectDir, "tsconfig.json");
  const srcDir = resolve(projectDir, "src");

  if (!(await exists(tsconfigPath))) {
    p.log.error(
      "tsconfig.json not found. Are you in a create-clasp project directory?"
    );
    process.exit(1);
  }

  if (!(await exists(srcDir))) {
    p.log.error(
      "src directory not found. Are you in a create-clasp project directory?"
    );
    process.exit(1);
  }

  const spinner = p.spinner();

  try {
    spinner.start("Compiling TypeScript...");
    await spawnAsync("npx", ["tsc"], { cwd: projectDir });
    spinner.stop("Build completed.");
  } catch (error) {
    spinner.stop("Build failed.");
    if (error instanceof Error) {
      p.log.error(error.message);
    }
    process.exit(1);
  }
}
