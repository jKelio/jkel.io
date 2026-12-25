// PostToolUse hook: type-checks the project after an edit to a .ts/.tsx file.
// Exit code 2 makes Claude Code hand stderr back to Claude.
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const { tool_input: input } = JSON.parse(await Bun.stdin.text());
const file = input?.file_path ?? "";
const relative = path.relative(root, file);
const isProjectFile = !relative.startsWith("..") && !path.isAbsolute(relative);

if (!/\.tsx?$/.test(file) || !isProjectFile) process.exit(0);

const result = spawnSync("bunx", ["tsc", "--noEmit", "--pretty", "false"], {
  cwd: root,
  encoding: "utf8",
});

if (result.status !== 0) {
  const output = result.error?.message ?? `${result.stdout}${result.stderr}`;
  console.error(`tsc --noEmit failed:\n${output.trim().slice(0, 6000)}`);
  process.exit(2);
}
