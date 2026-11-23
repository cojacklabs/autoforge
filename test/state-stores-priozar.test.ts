import { mkdir, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { FileProjectArtifactRepository } from "../src/artifacts/store.js";
import { ValidationEvidenceStore } from "../src/quality/evidence.js";
import { TraceabilityStore } from "../src/traceability/store.js";
import { TwinProjectionStore } from "../src/twin/store.js";
import { FileAgentHandoffRepository } from "../src/workflows/agent-handoff-store.js";
import { PlanningArtifactStore } from "../src/planning/store.js";

const temporaryDirectories: string[] = [];

async function createProject(stateDirectory: string): Promise<string> {
  const root = await mkdtemp(path.join(os.tmpdir(), "state-stores-"));
  temporaryDirectories.push(root);
  await mkdir(path.join(root, stateDirectory), { recursive: true });
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

/** Reads the resolved location a store will read from and write to. */
function location(store: object, field: "filePath" | "directory"): string {
  return (store as unknown as Record<string, string>)[field] as string;
}

function stores(root: string) {
  return [
    [
      "artifact registry",
      location(new FileProjectArtifactRepository(root), "filePath"),
      "artifacts/registry.json",
    ],
    [
      "validation evidence",
      location(new ValidationEvidenceStore(root), "filePath"),
      "quality/evidence.json",
    ],
    [
      "traceability",
      location(new TraceabilityStore(root), "filePath"),
      "traceability/links.json",
    ],
    [
      "twin projection",
      location(new TwinProjectionStore(root), "filePath"),
      "twin/projection.json",
    ],
    [
      "agent handoffs",
      location(new FileAgentHandoffRepository(root), "directory"),
      "handoffs",
    ],
    [
      "planning artifacts",
      location(new PlanningArtifactStore(root), "directory"),
      "planning",
    ],
  ] as const;
}

describe("state stores follow the active state directory", () => {
  it("resolves every store under .priozar once the project is migrated", async () => {
    const root = await createProject(".priozar");
    for (const [name, resolved, suffix] of stores(root)) {
      expect(resolved, name).toBe(path.join(root, ".priozar", suffix));
    }
  });

  it("keeps resolving under .autoforge for an unmigrated project", async () => {
    const root = await createProject(".autoforge");
    for (const [name, resolved, suffix] of stores(root)) {
      expect(resolved, name).toBe(path.join(root, ".autoforge", suffix));
    }
  });

  it("prefers .priozar when both directories exist", async () => {
    const root = await createProject(".autoforge");
    await mkdir(path.join(root, ".priozar"));
    for (const [name, resolved, suffix] of stores(root)) {
      expect(resolved, name).toBe(path.join(root, ".priozar", suffix));
    }
  });
});
