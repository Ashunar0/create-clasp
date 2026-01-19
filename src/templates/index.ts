import type { PackageManager } from "../utils/package-manager.js";

export function getTsConfig(): string {
  return `{
  "compilerOptions": {
    "target": "ES2019",
    "module": "none",
    "lib": ["ES2019"],
    "rootDir": "src",
    "outDir": "dist",
    "types": ["google-apps-script"],
    "strict": true
  },
  "include": ["src/**/*.ts"]
}
`;
}

export function getPackageJson(projectName: string): string {
  return `{
  "name": "${projectName}",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc",
    "open": "clasp open",
    "push": "NODE_OPTIONS=--openssl-legacy-provider tsc && clasp push"
  }
}
`;
}

export function getClaspIgnore(): string {
  return `node_modules/**
src/**
*.map
package.json
package-lock.json
pnpm-lock.yaml
yarn.lock
tsconfig.json
`;
}

export function getGitIgnore(): string {
  return `node_modules/
dist/
.env
*.log
`;
}

export function getIndexTs(): string {
  return `function hello() {
  Logger.log("Hello GAS from TypeScript");
}
`;
}

export function getAppsScriptJson(
  type: GasProjectType,
  timeZone = "Asia/Tokyo"
): string {
  const config: AppsScriptConfig = {
    timeZone,
    dependencies: {},
    exceptionLogging: "STACKDRIVER",
    runtimeVersion: "V8",
  };

  if (type === "webapp") {
    config.webapp = {
      executeAs: "USER_DEPLOYING",
      access: "MYSELF",
    };
  }

  return JSON.stringify(config, null, 2) + "\n";
}

export type GasProjectType =
  | "standalone"
  | "sheets"
  | "docs"
  | "forms"
  | "slides"
  | "webapp";

interface AppsScriptConfig {
  timeZone: string;
  dependencies: Record<string, unknown>;
  exceptionLogging: string;
  runtimeVersion: string;
  webapp?: {
    executeAs: string;
    access: string;
  };
}

export function getDevDependencies(): string[] {
  return ["typescript", "@types/google-apps-script"];
}

export function getNextSteps(pm: PackageManager): string {
  const runCmd = pm === "npm" ? "npm run" : pm;
  return `
Next steps:
  1. cd into your project directory
  2. ${runCmd} build   # Compile TypeScript
  3. ${runCmd} push    # Push to Google Apps Script
  4. clasp open        # Open in GAS editor
`;
}
