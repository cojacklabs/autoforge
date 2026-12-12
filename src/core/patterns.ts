import { normalizeProjectRelativePath } from "./paths.js";
import { FRAMEWORK_IDENTITY } from "./vocabularies.js";

function globExpression(pattern: string): RegExp {
  let expression = "^";
  for (let index = 0; index < pattern.length; index += 1) {
    const character = pattern[index]!;
    if (character === "*" && pattern[index + 1] === "*") {
      if (pattern[index + 2] === "/") {
        expression += "(?:.*/)?";
        index += 2;
      } else {
        expression += ".*";
        index += 1;
      }
    } else if (character === "*") {
      expression += "[^/]*";
    } else if (character === "?") {
      expression += "[^/]";
    } else {
      expression += character.replace(/[|\\{}()[\]^$+?.]/g, "\\$&");
    }
  }
  return new RegExp(`${expression}$`);
}

/**
 * During the AutoForge to Priozar compatibility window a work item's scope may
 * name either state directory while the project uses the other. Both names are
 * folded to one form so `.autoforge/**` still governs a migrated `.priozar/`
 * tree. Only a whole leading segment is folded; look-alike or nested names are
 * left alone.
 */
function canonicalStatePath(relativePath: string): string {
  const legacy = FRAMEWORK_IDENTITY.current.stateDirectory;
  const canonical = FRAMEWORK_IDENTITY.successor.stateDirectory;
  return relativePath === legacy || relativePath.startsWith(`${legacy}/`)
    ? `${canonical}${relativePath.slice(legacy.length)}`
    : relativePath;
}

export function matchesRepositoryPattern(
  candidatePath: string,
  pattern: string,
): boolean {
  const normalizedPath = normalizeProjectRelativePath(candidatePath);
  const normalizedPattern = normalizeProjectRelativePath(pattern);
  return globExpression(canonicalStatePath(normalizedPattern)).test(
    canonicalStatePath(normalizedPath),
  );
}
