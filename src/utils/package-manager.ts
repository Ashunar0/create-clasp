import { spawnAsync } from "./exec.js";

export type PackageManager = "pnpm" | "npm" | "yarn";

export async function installDependencies(
  pm: PackageManager,
  cwd: string
): Promise<void> {
  await spawnAsync(pm, ["install"], { cwd });
}

export async function installDevDependencies(
  pm: PackageManager,
  packages: string[],
  cwd: string
): Promise<void> {
  const args = getInstallDevArgs(pm, packages);
  await spawnAsync(pm, args, { cwd });
}

function getInstallDevArgs(pm: PackageManager, packages: string[]): string[] {
  switch (pm) {
    case "pnpm":
      return ["add", "-D", ...packages];
    case "npm":
      return ["install", "-D", ...packages];
    case "yarn":
      return ["add", "-D", ...packages];
  }
}

export function getRunCommand(pm: PackageManager, script: string): string {
  switch (pm) {
    case "pnpm":
      return `pnpm ${script}`;
    case "npm":
      return `npm run ${script}`;
    case "yarn":
      return `yarn ${script}`;
  }
}
