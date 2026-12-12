import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { ClaudeAgentAdapter } from "../src/agents/claude.js";
import { CodexAgentAdapter } from "../src/agents/codex.js";
import {
  inspectManagedInstructionBlock,
  mergeManagedInstructionBlock,
  type ManagedInstructionBlock,
} from "../src/agents/instructions.js";
import { initializeProject } from "../src/commands/init.js";

const temporaryDirectories: string[] = [];

async function createProject(): Promise<string> {
  const root = await mkdtemp(path.join(os.tmpdir(), "legacy-markers-"));
  temporaryDirectories.push(root);
  await mkdir(path.join(root, ".git"));
  await initializeProject({ projectRoot: root });
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

const block: ManagedInstructionBlock = {
  fileName: "X.md",
  startMarker: "<!-- priozar:x:start -->",
  endMarker: "<!-- priozar:x:end -->",
  legacyMarkers: [
    {
      startMarker: "<!-- autoforge:x:start -->",
      endMarker: "<!-- autoforge:x:end -->",
    },
  ],
  content: "<!-- priozar:x:start -->\nnew\n<!-- priozar:x:end -->",
};
const legacyText =
  "keep above\n\n<!-- autoforge:x:start -->\nold\n<!-- autoforge:x:end -->\n\nkeep below\n";

describe("managed blocks written under the AutoForge markers", () => {
  it("reports a legacy block as outdated, not absent", () => {
    expect(inspectManagedInstructionBlock(legacyText, block)).toBe("outdated");
  });

  it("rewrites a legacy block in place under the Priozar markers", () => {
    const merged = mergeManagedInstructionBlock(legacyText, block);
    expect(merged).toContain("<!-- priozar:x:start -->\nnew");
    expect(merged).not.toContain("autoforge:x");
    expect(merged).toContain("keep above");
    expect(merged).toContain("keep below");
    expect(inspectManagedInstructionBlock(merged, block)).toBe("configured");
  });

  it("prefers the current markers when both are present", () => {
    const both = `${block.content}\n\n<!-- autoforge:x:start -->\nold\n<!-- autoforge:x:end -->\n`;
    expect(inspectManagedInstructionBlock(both, block)).toBe("configured");
  });

  it("still flags an unbalanced legacy block as malformed", () => {
    expect(
      inspectManagedInstructionBlock("<!-- autoforge:x:start -->\n", block),
    ).toBe("malformed");
  });

  it("migrates a Codex AGENTS.md block on the next setup", async () => {
    const root = await createProject();
    const file = path.join(root, "AGENTS.md");
    await writeFile(
      file,
      "# Team\n\nKeep this.\n\n<!-- autoforge:codex:start -->\nold text\n<!-- autoforge:codex:end -->\n",
    );
    await new CodexAgentAdapter({ temporaryId: () => "t" }).setup({
      projectRoot: root,
    });
    const text = await readFile(file, "utf8");
    expect(text.match(/priozar:codex:start/g)).toHaveLength(1);
    expect(text).not.toContain("autoforge:codex");
    expect(text).toContain("Keep this.");
    expect(text).not.toContain("old text");
  });

  it("replaces the legacy Claude hook command and keeps other hooks", async () => {
    const root = await createProject();
    await mkdir(path.join(root, ".claude"));
    const settings = path.join(root, ".claude/settings.json");
    await writeFile(
      settings,
      JSON.stringify({
        hooks: {
          PreToolUse: [
            {
              matcher: "Edit|Write|NotebookEdit",
              hooks: [
                { type: "command", command: "autoforge check --hook claude" },
                { type: "command", command: "echo mine" },
              ],
            },
          ],
        },
      }),
    );
    await new ClaudeAgentAdapter({ temporaryId: () => "t" }).setup({
      projectRoot: root,
    });
    const text = await readFile(settings, "utf8");
    expect(text).toContain('"priozar check --hook claude"');
    expect(text).not.toContain("autoforge check --hook claude");
    expect(text).toContain("echo mine");
    expect(text.match(/priozar check --hook claude/g)).toHaveLength(1);
  });
});
