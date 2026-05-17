import { execSync } from "node:child_process";

const commands = [
  ["node", ["--version"]],
  ["npm", ["--version"]],
  ["npx", ["--version"]],
  ["git", ["--version"]],
  ["gh", ["--version"]],
  ["vercel", ["--version"]],
  ["netlify", ["--version"]],
];

let failed = false;

for (const [command, args] of commands) {
  try {
    const output = execSync(`${command} ${args.join(" ")}`, { encoding: "utf8" }).trim();
    console.log(`${command}: ${output}`);
  } catch {
    failed = true;
    console.error(`${command}: missing or not executable`);
  }
}

process.exitCode = failed ? 1 : 0;
