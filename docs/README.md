# Priozar Documentation

This page is the navigation entry point for humans and coding agents. Use it to
distinguish current operational guidance from historical design records.

The installed CLI is authoritative for exact syntax:

```bash
priozar version
priozar help
priozar schemas list
```

## Start Here

| Need                                                         | Read                                                              |
| ------------------------------------------------------------ | ----------------------------------------------------------------- |
| Install Priozar and complete a first work item               | [Quickstart](QUICKSTART.md)                                       |
| Assign Claude, Codex, Cursor, Gemini, Grok, or another agent | [Agent Setup Guide](PRIOZAR_AGENT_SETUP_GUIDE.md)                 |
| Decide which capability to use for a prompt                  | [Agentic AI Guide](PRIOZAR_AGENTIC_AI_GUIDE.md)                   |
| Look up exact CLI syntax                                     | [CLI Reference](PRIOZAR_CLI_REFERENCE.md)                         |
| Bootstrap a product idea through gated artifacts             | [Bootstrap Pipeline](BOOTSTRAP_PIPELINE.md)                       |
| Transfer work between agents                                 | [Cross-Agent Handoffs](CROSS_AGENT_HANDOFFS.md)                   |
| Understand durable versus operational state                  | [Governance and Memory](GOVERNANCE_AND_MEMORY.md)                 |
| Migrate an existing repository to Priozar                    | [Priozar Brand Migration Guide](PRIOZAR_BRAND_MIGRATION_GUIDE.md) |
| Release the rename (npm, GitHub, domain)                     | [Priozar Release Checklist](PRIOZAR_RELEASE_CHECKLIST.md)         |
| Configure local model credentials                            | [Local Provider Credentials](LOCAL_PROVIDER_CREDENTIALS.md)       |
| Apply durable code-commenting governance                     | [Code Commenting Standard](CODE_COMMENTING_STANDARD.md)           |

## Continuous Workflow

1. Capture and assess an idea with `intent`.
2. Register evidence and provenance with `research` and `knowledge`.
3. Check `constitution`, `domain`, and applicable doctrines.
4. Validate and import design specifications with `design`.
5. Generate planning artifacts or create features, phases, tasks, and issues.
6. Record explainable priority with `strategy`.
7. Start scoped work and resolve `context --explain`.
8. Validate edits with `check` and `gate check`.
9. Record decisions and evidence before `done`.
10. Use `recap`, handoffs, orchestration, and the twin to continue with another
    person, agent, machine, or session.

Do not use raw conversational transcripts as the source of truth. Persist the
decisions, active work, changed files, validation, risks, open questions, and
next action that another participant needs.

## v0.26 Release

- [Priozar Release Checklist](PRIOZAR_RELEASE_CHECKLIST.md)
- [Priozar Brand Migration Guide](PRIOZAR_BRAND_MIGRATION_GUIDE.md)
- [Changelog](../CHANGELOG.md)

## v0.25 Architecture and Release

- [Platform Migration Plan](planning/0.25/PLATFORM_MIGRATION_PLAN.md)
- [Package Ownership and Versioning](planning/0.25/PACKAGE_OWNERSHIP_AND_VERSIONING_POLICY.md)
- [Migration Guide](planning/0.25/MIGRATION_GUIDE.md)
- [Release Readiness](planning/0.25/RELEASE_READINESS.md)
- [Independent Claude Audit](planning/0.25/CLAUDE_AUDIT_REPORT.md)
- [Future Intelligence and Design Orchestration](planning/0.25/FUTURE_INTELLIGENCE_AND_DESIGN_ORCHESTRATION.md)

The planning documents preserve the architecture, release gates, audit trail,
and publication record. Experimental Agent and Providers work remains subject
to its own approval gates.

## Current Framework North-Star

- [Priozar Framework North-Star](planning/0.26/PRIOZAR_FRAMEWORK_NORTH_STAR.md)
- [Priozar Framework Roadmap](planning/0.26/PRIOZAR_FRAMEWORK_ROADMAP.md)
- [Forger Brand and Compatibility Migration](planning/0.26/FORGER_BRAND_AND_COMPATIBILITY_MIGRATION.md)
- [Forger Identity Verification](planning/0.26/FORGER_IDENTITY_VERIFICATION.md)
- [Successor Identity Shortlist](planning/0.26/SUCCESSOR_IDENTITY_SHORTLIST.md)
- [Hybrid SQLite Storage Boundary](planning/0.26/HYBRID_SQLITE_STORAGE_BOUNDARY.md)
- [Separated Future AI Product Portfolio](planning/0.26/SEPARATED_FUTURE_AI_PRODUCT_PORTFOLIO.md)
- [AutoForgeAI Orchestration Capability Adoption](planning/0.26/AUTOFORGEAI_ORCHESTRATION_CAPABILITY_ADOPTION.md)
- [Agentic SDLC Product Track](planning/0.26/AGENTIC_SDLC_PRODUCT_TRACK.md)

The framework north-star and framework roadmap are authoritative. Priozar is
not a first-party AI agent; compatible external agents reason and execute while
Priozar supplies persistent project intelligence, governance, context,
coordination, and validation. Earlier AI-operator, Agentic SDLC product, and
Visual Product Studio plans are historical or transferred concepts and do not
authorize implementation in this repository.

## Specialist References

- `docs/ai/` contains companion operating playbooks. Its README identifies
  which guidance remains current.
- `docs/prd/` contains product requirements.
- `docs/blueprint/` contains product and technical blueprints.
- `docs/uiux/` contains UI/UX references.
- `docs/observability/` and `docs/perf/` contain operational guidance.

## Historical Material

Documents under `docs/planning/<older-version>/`, `docs/superpowers/`, and much
of `docs/dev/` preserve prior implementation history. They may mention commands
or architecture that no longer exist. Treat them as historical evidence unless
a current guide links to them explicitly; never copy command syntax from them
without confirming it through `priozar help` or the current CLI reference.

The root-level `docs/AUTOFORGE_*.md`, `ORCHESTRATOR_CONTEXT.md` and
`PROMPT_HANDBOOK.md` are v0.3-era design records written before the rename to
Priozar. They keep their original names and wording as history.
