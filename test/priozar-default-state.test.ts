import { mkdir, mkdtemp, readFile, rename, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { ClaudeAgentAdapter } from "../src/agents/claude.js";
import { canonicalAgentContextPath } from "../src/agents/context.js";
import { GeminiAgentAdapter } from "../src/agents/gemini.js";
import {
  initializeProject,
  inspectInstallation,
} from "../src/commands/init.js";

const temporaryDirectories: string[] = [];

async function createProject(): Promise<string> {
  const root = await mkdtemp(path.join(os.tmpdir(), "priozar-default-"));
  temporaryDirectories.push(root);
  await mkdir(path.join(root, ".git"));
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

describe("new projects use the Priozar state directory", () => {
  it("init creates .priozar and no .autoforge", async () => {
    const root = await createProject();
    const inspection = await initializeProject({ projectRoot: root });
    expect(inspection.status).toBe("current");
    expect(path.basename(inspection.directory)).toBe(".priozar");
    await expect(
      readFile(path.join(root, ".priozar", "config.json"), "utf8"),
    ).resolves.toContain("schemaVersion");
    await expect(
      readFile(path.join(root, ".autoforge", "config.json"), "utf8"),
    ).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("refuses to initialize a project that already has a legacy install", async () => {
    const root = await createProject();
    await initializeProject({ projectRoot: root });
    await rename(path.join(root, ".priozar"), path.join(root, ".autoforge"));
    await expect(
      initializeProject({ projectRoot: root }),
    ).rejects.toMatchObject({ exitCode: expect.any(Number) });
    await expect(
      readFile(path.join(root, ".priozar", "config.json"), "utf8"),
    ).rejects.toMatchObject({ code: "ENOENT" });
    expect((await inspectInstallation(root)).status).toBe("current");
  });
});

describe("agent instructions name the directory the project really uses", () => {
  it("points a new project at .priozar", async () => {
    const root = await createProject();
    await initializeProject({ projectRoot: root });
    expect(canonicalAgentContextPath(root)).toBe(".priozar/context/current.md");
    await new ClaudeAgentAdapter({ temporaryId: () => "t" }).setup({
      projectRoot: root,
    });
    const text = await readFile(path.join(root, "CLAUDE.md"), "utf8");
    expect(text).toContain(".priozar/context/current.md");
    expect(text).not.toContain(".autoforge/context/current.md");
  });

  it("keeps pointing an unmigrated project at .autoforge", async () => {
    const root = await createProject();
    await initializeProject({ projectRoot: root });
    await rename(path.join(root, ".priozar"), path.join(root, ".autoforge"));
    expect(canonicalAgentContextPath(root)).toBe(
      ".autoforge/context/current.md",
    );
    await new GeminiAgentAdapter({ temporaryId: () => "t" }).setup({
      projectRoot: root,
    });
    const text = await readFile(path.join(root, "GEMINI.md"), "utf8");
    expect(text).toContain("@./.autoforge/context/current.md");
    expect(text).not.toContain(".priozar/context");
  });
});
