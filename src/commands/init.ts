import * as p from "@clack/prompts";
import { resolve } from "node:path";
import { writeFileWithDir, exists, resolvePath } from "../utils/fs.js";
import { spawnAsync } from "../utils/exec.js";
import {
  type PackageManager,
  installDependencies,
  installDevDependencies,
} from "../utils/package-manager.js";
import {
  getTsConfig,
  getPackageJson,
  getClaspIgnore,
  getGitIgnore,
  getIndexTs,
  getAppsScriptJson,
  getDevDependencies,
  getNextSteps,
  type GasProjectType,
} from "../templates/index.js";

export async function init(projectNameArg?: string): Promise<void> {
  p.intro("create-clasp - GAS Project Setup");

  const projectName = await getProjectName(projectNameArg);
  if (p.isCancel(projectName)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const projectType = await getProjectType();
  if (p.isCancel(projectType)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const packageManager = await getPackageManager();
  if (p.isCancel(packageManager)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const projectDir = resolve(process.cwd(), projectName);

  if (await exists(projectDir)) {
    p.log.error(`Directory "${projectName}" already exists.`);
    process.exit(1);
  }

  const spinner = p.spinner();

  try {
    // Create project files
    spinner.start("Creating project files...");
    await createProjectFiles(projectDir, projectName, projectType);
    spinner.stop("Project files created.");

    // Run clasp create
    spinner.start("Creating GAS project with clasp...");
    await runClaspCreate(projectDir, projectName, projectType);
    spinner.stop("GAS project created.");

    // Initialize package manager
    spinner.start(`Initializing ${packageManager}...`);
    await initPackageManager(packageManager, projectDir);
    spinner.stop(`${packageManager} initialized.`);

    // Install dependencies
    spinner.start("Installing dependencies...");
    await installDependencies(packageManager, projectDir);
    await installDevDependencies(packageManager, getDevDependencies(), projectDir);
    spinner.stop("Dependencies installed.");

    p.outro("Project created successfully!");

    console.log(getNextSteps(packageManager));
    console.log(`  cd ${projectName}`);
  } catch (error) {
    spinner.stop("Failed.");
    if (error instanceof Error) {
      p.log.error(error.message);
    }
    process.exit(1);
  }
}

async function getProjectName(
  projectNameArg?: string
): Promise<string | symbol> {
  if (projectNameArg) {
    return projectNameArg;
  }

  return p.text({
    message: "Project name:",
    placeholder: "my-gas-project",
    validate: (value) => {
      if (!value) return "Project name is required.";
      if (!/^[a-z0-9-]+$/.test(value)) {
        return "Project name can only contain lowercase letters, numbers, and hyphens.";
      }
    },
  });
}

async function getProjectType(): Promise<GasProjectType | symbol> {
  return p.select({
    message: "GAS project type:",
    options: [
      { value: "standalone", label: "Standalone" },
      { value: "sheets", label: "Google Sheets" },
      { value: "docs", label: "Google Docs" },
      { value: "forms", label: "Google Forms" },
      { value: "slides", label: "Google Slides" },
      { value: "webapp", label: "Web App" },
    ],
  }) as Promise<GasProjectType | symbol>;
}

async function getPackageManager(): Promise<PackageManager | symbol> {
  return p.select({
    message: "Package manager:",
    options: [
      { value: "pnpm", label: "pnpm" },
      { value: "npm", label: "npm" },
      { value: "yarn", label: "yarn" },
    ],
  }) as Promise<PackageManager | symbol>;
}

async function createProjectFiles(
  projectDir: string,
  projectName: string,
  projectType: GasProjectType
): Promise<void> {
  // Create tsconfig.json
  await writeFileWithDir(
    resolvePath(projectDir, "tsconfig.json"),
    getTsConfig()
  );

  // Create package.json
  await writeFileWithDir(
    resolvePath(projectDir, "package.json"),
    getPackageJson(projectName)
  );

  // Create .claspignore
  await writeFileWithDir(
    resolvePath(projectDir, ".claspignore"),
    getClaspIgnore()
  );

  // Create .gitignore
  await writeFileWithDir(
    resolvePath(projectDir, ".gitignore"),
    getGitIgnore()
  );

  // Create src/index.ts
  await writeFileWithDir(
    resolvePath(projectDir, "src", "index.ts"),
    getIndexTs()
  );

  // Create dist directory
  await writeFileWithDir(
    resolvePath(projectDir, "dist", ".gitkeep"),
    ""
  );

  // Create appsscript.json (will be overwritten by clasp if needed)
  await writeFileWithDir(
    resolvePath(projectDir, "dist", "appsscript.json"),
    getAppsScriptJson(projectType)
  );
}

async function runClaspCreate(
  projectDir: string,
  projectName: string,
  projectType: GasProjectType
): Promise<void> {
  const args = ["create", "--title", projectName, "--rootDir", "dist"];

  if (projectType !== "standalone") {
    args.push("--type", projectType);
  }

  await spawnAsync("clasp", args, { cwd: projectDir });
}

async function initPackageManager(
  pm: PackageManager,
  cwd: string
): Promise<void> {
  // package.json is already created, just need to ensure lockfile
  // This step is handled by installDependencies
}
