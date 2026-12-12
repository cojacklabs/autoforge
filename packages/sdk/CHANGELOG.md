# @cojacklabs/autoforge-sdk

## 0.2.0

### Minor Changes

- d1112ce: Rename AutoForge to Priozar. The root Core CLI package is not a workspace member, so its 0.26.0 bump is applied by hand at release time.

  - Packages are now published as `@cojacklabs/priozar`, `-core`, `-protocol` and `-sdk`. The `@cojacklabs/autoforge*` names are deprecated, not removed.
  - `@cojacklabs/priozar` provides the `priozar` executable and keeps `autoforge` as a deprecated alias for the compatibility window.
  - Project state is read from `.priozar/` first, with `.autoforge/` as a fallback. `priozar migrate brand` moves a project with a recoverable backup.
  - `PRIOZAR_*` environment variables take precedence over `AUTOFORGE_*`. The protocol and SDK keep their AutoForge identifiers as deprecated aliases.
  - `priozar.config.json` is read first, falling back to `autoforge.config.json`.
  - `priozar init` and `priozar attach` create `.priozar/` for new projects. A project that only has `.autoforge/` keeps working until it is migrated.

### Patch Changes

- Updated dependencies [d1112ce]
  - @cojacklabs/priozar-core@0.2.0
  - @cojacklabs/priozar-protocol@0.2.0

## 0.1.1

### Patch Changes

- Replace workspace-only dependency ranges with publishable npm-compatible
  ranges so pnpm and other package managers can install the public package set.
- Updated dependencies
  - @cojacklabs/autoforge-core@0.1.1
