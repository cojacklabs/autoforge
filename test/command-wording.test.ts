import { mkdir, mkdtemp, rename, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { runContractCommand } from "../src/commands/contract.js";
import { initializeProject } from "../src/commands/init.js";
import { runMigrateCommand } from "../src/commands/migrate.js";

const directories: string[] = [];

async function createLegacyProject(): Promise<string> {
  const projectRoot = await createProject();
  await rename(
    path.join(projectRoot, ".priozar"),
    path.join(projectRoot, ".autoforge"),
  );
  return projectRoot;
}

async function createProject(): Promise<string> {
  const projectRoot = await mkdtemp(path.join(os.tmpdir(), "wording-"));
  directories.push(projectRoot);
  await mkdir(path.join(projectRoot, ".git"));
  await initializeProject({ projectRoot });
  return projectRoot;
}

afterEach(async () => {
  await Promise.all(
    directories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

describe("command wording follows the Priozar name", () => {
  it("names priozar in the brand migration apply hint", async () => {
    const projectRoot = await createLegacyProject();
    const output = { stdout: vi.fn(), stderr: vi.fn() };
    await runMigrateCommand({
      args: ["brand", "--dry-run"],
      output,
      startDirectory: projectRoot,
    });
    const text = String(output.stdout.mock.calls[0]?.[0]);
    expect(text).toContain("priozar migrate brand");
    expect(text).not.toContain("'autoforge migrate");
  });

  it("names priozar in the migrate usage message", async () => {
    const projectRoot = await createProject();
    const output = { stdout: vi.fn(), stderr: vi.fn() };
    await runMigrateCommand({
      args: ["--bogus"],
      output,
      startDirectory: projectRoot,
    });
    expect(output.stderr).toHaveBeenCalledWith(
      "Usage: priozar migrate [brand] [--dry-run] [--json]",
    );
  });

  it("reports the state directory the contract was written to", async () => {
    const projectRoot = await createProject();
    const output = { stdout: vi.fn(), stderr: vi.fn() };
    await runContractCommand({
      args: ["generate", "generic"],
      output,
      startDirectory: projectRoot,
    });
    expect(output.stdout).toHaveBeenLastCalledWith(
      "Generated .priozar/agent-contract.json",
    );

    await rename(
      path.join(projectRoot, ".priozar"),
      path.join(projectRoot, ".autoforge"),
    );
    await runContractCommand({
      args: ["generate", "generic"],
      output,
      startDirectory: projectRoot,
    });
    expect(output.stdout).toHaveBeenLastCalledWith(
      "Generated .autoforge/agent-contract.json",
    );
  });
});
