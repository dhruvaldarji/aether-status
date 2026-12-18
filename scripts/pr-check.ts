import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const branchPattern = /^(?:feat|fix|chore|docs|spec|test)\/(AET-[0-9]+)-[a-z0-9-]+$/;
const titlePattern = /^(?:feat|fix|chore|docs|spec|test)(?:\([a-z0-9-]+\))?!?: \S.* \((AET-[0-9]+)\)$/;

try {
  const { values } = parseArgs({
    options: {
      branch: { type: "string" },
      title: { type: "string" },
      "body-file": { type: "string" },
      pr: { type: "string" },
    },
  });
  let branch: string;
  let title: string;
  let body: string;
  if (values.pr !== undefined) {
    if (!/^\d+$/.test(values.pr) || values.branch || values.title || values["body-file"]) {
      throw new Error("Use --pr with a numeric PR number and no other options.");
    }
    const result = execFileSync("gh", ["pr", "view", values.pr, "--json", "headRefName,title,body"], { encoding: "utf8" });
    ({ headRefName: branch, title, body } = JSON.parse(result));
  } else {
    if (!values.title || !values["body-file"]) throw new Error("Provide --title and --body-file.");
    branch = values.branch ?? execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim();
    title = values.title;
    body = readFileSync(values["body-file"], "utf8");
  }
  const branchRef = branch.match(branchPattern)?.[1];
  const titleRef = title.match(titlePattern)?.[1];
  const lines = body.replace(/(?:\r?\n[ \t]*)+$/, "").split(/\r?\n/);
  const references = lines.filter((line) => /^\s*Refs:/.test(line));
  const bodyRef = references.length === 1 && references[0] === lines.at(-1)
    ? references[0].match(/^Refs: (AET-[0-9]+)$/)?.[1]
    : undefined;
  function fail(rule: string, value: unknown, example: string) {
    console.error(`Rule: ${rule}\nValue: ${JSON.stringify(value)}\nPassing example: ${example}`);
    process.exitCode = 1;
  }
  if (!branchRef) fail("Use a typed branch with a task and slug", branch, "docs/AET-3817-contribution-docs");
  if (!titleRef) fail("Use a Conventional Commit title ending in a task", title, "docs: document contribution checks (AET-3817)");
  if (!bodyRef) fail("End the body with one standalone task reference", references, "Refs: AET-3817");
  if (branchRef && titleRef && bodyRef && (branchRef !== titleRef || titleRef !== bodyRef)) {
    fail("Use the same task in all fields", { branchRef, titleRef, bodyRef }, "AET-3817 in the branch, title and body");
  }
  if (!process.exitCode) console.log("pr-check: ok");
} catch (error) {
  console.error(String(error));
  console.error("Passing example: bun scripts/pr-check.ts --title 'docs: document contribution checks (AET-3817)' --body-file pr.md");
  process.exitCode = 1;
}
