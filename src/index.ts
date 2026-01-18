import cac from "cac";
import { init } from "./commands/init.js";
import { build } from "./commands/build.js";
import { push } from "./commands/push.js";

const cli = cac("create-clasp");

cli
  .command("init [project-name]", "Create a new GAS project with TypeScript")
  .action(init);

cli.command("build", "Compile TypeScript to JavaScript").action(build);

cli.command("push", "Build and push to Google Apps Script").action(push);

cli.help();
cli.version("0.1.0");
cli.parse();
