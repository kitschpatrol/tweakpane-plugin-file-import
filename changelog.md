# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [1.2.0-fork.5] - 2027-01-02

### Maintenance

- Update pnpm to `12.31.0` and refresh `chagent`, `@kitschpatrol/shared-config`, `tsdown`, `@tsdown/css`, Sass, and Vite. Both minified builds are slightly smaller ([#4](https://github.com/kitschpatrol/tweakpane-plugin-file-import/pull/4)).
- Move the ESLint 10 exception for `eslint-plugin-jsx-a11y` to a pnpm `:peer` override and add peer overrides for `@napi-rs/wasm-runtime` to support emnapi `2.0.0-rc.2`.
- Update pnpm's minimum release age exemptions for `chagent`, `lognow`, and `remark-mdat`.
- Remove the redundant `ts/no-restricted-types` override, add `napi` to the CSpell dictionary, and exempt the explicit `css: string` export from ESLint autofixes to keep the published TypeScript declarations self-contained.
- Update the pinned GitHub Actions for fork maintenance, release notes, and automated dependency updates. Fetch the full Git history for dependency updates and use `git merge-base --is-ancestor` to verify that release tags are on the default branch.
- Extend the copyright notice for fork modifications through 2027.

## [1.2.0-fork.4] - 2026-12-02

### Documentation

- Document `chagent` as the changelog generator in the contributing guide and simplify the guidance on unsolicited pull requests.

### Maintenance

- Update pnpm to `12.25.1` and refresh `chagent`, `@kitschpatrol/shared-config`, Vite, and Vitest. Move SCSS linting to Stylelint 18 and update pnpm's minimum release age exemption for `chagent`.
- Remove redundant ESLint, CSpell, and Knip overrides now covered by the shared configuration.
- Update the pinned GitHub Actions for Node.js setup, fork maintenance, GitHub releases, repository metadata syncing, and automated dependency updates.
- Add `.claude/skills` to pnpm's workspace skill directories.

## [1.2.0-fork.3] - 2026-11-12

### Fixed

- Scope delete-button spacing to the file input so other Tweakpane buttons no longer receive an extra top margin.

### Maintenance

- Update the Sass and Vite development requirements to `^1.108.2` and `^8.3.8`.

## [1.2.0-fork.2] - 2026-11-11

### Added

- Add `/lite` and minified lite builds with externalized `@tweakpane/core`.
- Export `PluginInputParams` from the package root and `/lite`.

### Changed

- Bundle `@tweakpane/core` in the default builds; use `/lite` to share core with other plugins.
- **Breaking:** Restrict package exports to the root, `/lite`, and `/package.json`, and move declarations to `dist/tweakpane-plugin-file-import.d.ts`.
- **Breaking:** Raise the distributed JavaScript target from ES2017 to ES2022.
- **Breaking:** Restrict the declared Node.js installation range to 18, 20, 22, 24, and 26+.

### Fixed

- Clear the drag highlight even when processing a dropped file throws.
- Render `invalidFiletypeMessage` as plain text so markup is displayed literally.
- Type the exported `css` value as `string` instead of the build placeholder literal.

### Documentation

- Restore scoped-package installation and Tweakpane 4 usage examples, explain `/lite` dependency handling, and update contribution guidance.
- Move the browser example to a Vite demo that loads plugin source directly.

### Maintenance

- Replace Rollup with tsdown for JavaScript, declarations, inline SCSS, and watch builds, with `publint` and Are the Types Wrong package checks.
- Adopt shared `ksc` linting, formatting, type and dependency checks, with matching VS Code settings and tasks.
- Add Vitest coverage using happy-dom for plugin registration, styles, file selection and drops, validation, clearing, refresh, and disposal.
- Add Linux, macOS, and Windows CI builds running lint and tests on Node.js 24.
- Add a monthly dependency-maintenance workflow that opens pull requests using `ksc-update`.
- Integrate `chagent` into release version bumps and refresh GitHub release actions.
- Build releases after versioning and remove the install-time `prepare` build hook and the release script's test step.
- Refresh development dependencies and update pnpm to 12.18.0.

## [1.2.0-fork.1] - 2026-10-15

### Documentation

- Document `-fork.N` release versioning, refresh reference links, and add upstream and fork license attribution.

### Maintenance

- Refresh development dependencies to TypeScript 6, ESLint 10, and pnpm 12, remove obsolete tooling, and declare contributor Node.js requirements.
- Modernize Sass and TypeScript build configuration, target ES2017, set the declaration source root, and add missing `tslib` and pnpm native-build configuration.
- Replace npm-run-all/onchange/rimraf tasks with pnpm, shx, and Rollup watch mode, rebuilding inlined CSS when Sass sources or imports change.
- Add mdat README generation and validation, and run tests and builds before publishing fork releases.
- Add scheduled repository/homepage link checks and upstream fork synchronization, and refresh release/metadata workflows with pinned actions.
- Correct the package repository URL and update author and maintainer metadata.

## [1.2.0] - 2026-02-24

### Fixed

- Declare `type: module` to match the package's existing ES module output.

### Maintenance

- Refresh development dependencies, including ESLint 10 and Rollup 4, and replace the legacy Terser plugin with `@rollup/plugin-terser`.
- Modernize Sass compilation and TypeScript module resolution, target ES2017, update asset scripts for ESM, and add dependency overrides for build warnings.
- Update CI actions and test on Node.js 20, 22, 24, and the latest release, removing Node.js 18 from the tooling matrix.

## [1.1.2-beta.2] - 2025-03-04

### Changed

- Remove the pnpm engine restriction from package installation.

### Maintenance

- Update the runtime requirement for `@tweakpane/core` to `^2.0.5`.
- Declare missing ESLint configuration dependencies, refresh development tooling, and update the project package manager to pnpm 10.
- Publish releases with npm's `latest` tag and update the release and repository-metadata workflows.

## [1.1.2-beta.1] - 2024-10-22

### Changed

- **Breaking:** Publish the fork as `@kitschpatrol/tweakpane-plugin-file-import` and explicitly declare it as an ES module package.
- **Breaking:** Externalize `@tweakpane/core` as a runtime dependency requiring `^2.0.4`; direct browser imports now need an import map.
- **Breaking:** Declare Node.js 18+ and pnpm 9+ engine requirements.

### Fixed

- Emit TypeScript declarations inside the package's `dist/types` directory so the declared type entry point is included.

### Documentation

- Explain the fork's dependency externalization and versioning, and update the browser example to use import maps.

### Maintenance

- Adopt pnpm and refresh development dependencies, including Rollup 4 and the official `@rollup/plugin-terser` minifier.
- Replace upstream CI and Dependabot configuration with GitHub release/metadata workflows and switch the release command to bumpp.

## [1.1.1] - 2024-09-13

### Documentation

- Add an initial `npm run build:dev` step to the contributor preview instructions.

### Maintenance

- Migrate to ESLint 9 flat configuration, update lint/format commands, and refresh TypeScript, build, formatting, and release dependencies.
- Remove Node.js 16 from CI because the updated ESLint tooling requires a newer Node.js version.

## [1.1.0] - 2024-05-31

### Added

- Allow custom invalid-filetype warnings through `invalidFiletypeMessage`, preserving the configured message across selections and deletions.

### Documentation

- Document the custom warning option and update the legacy Tweakpane 3 installation example.

## [1.0.2] - 2024-05-09

### Added

- Show invalid-filetype warnings for five seconds and highlight the drop area while dragging.

### Changed

- **Breaking:** Require Tweakpane 4 and migrate registration and bindings to its plugin bundle API, including `id`/`css` exports and `addBinding` usage.
- **Breaking:** Distribute ES modules instead of UMD bundles, requiring module imports for browser usage.

### Fixed

- Fix file selection on iOS Safari by using a persistent native file input.
- Apply `filetypes` validation to dropped files and configure native file dialogs with the allowed extensions.

### Documentation

- Add Tweakpane 4 usage examples and compatibility guidance for users remaining on Tweakpane 3.
- Correct the contributor startup command to `npm start` and document the Node.js 16+ tooling requirement.

### Maintenance

- Refresh TypeScript, linting, formatting, and Rollup dependencies, remove unused test tooling, and restore the release-it command.
- Enable weekly Dependabot updates and update CI to check Node.js 16, 18, 20, and the latest release.
- Start a local browser preview server alongside source watching with `npm start`.
- Refactor controller/view responsibilities and remove native event listeners when the control is disposed.

## [0.1.4] - 2023-07-17

### Documentation

- Correct browser registration to use `TweakpaneFileImportPlugin` and align the module import examples.

## [0.1.3] - 2023-06-21

### Maintenance

- Correct the package homepage to point to the project's GitHub repository.

## [0.1.2] - 2023-06-12

### Documentation

- Correct the npm badge link to point to the published package.

### Maintenance

- Add homepage and Git repository metadata to the package manifest.

## [0.1.1] - 2023-06-03

### Documentation

- Expand npm/CDN installation, parameter, and contributor guidance, and correct plugin registration in the browser test example.

### Maintenance

- Add GitHub Actions build and lint checks for pushes and pull requests across Node.js 14, 16, 18, and 20.
- Refresh ESLint, TypeScript ESLint, Prettier integration, and import-sorting dependencies.

## [0.1.0] - 2023-06-03

### Added

- Provide a Tweakpane 3 `file-input` binding through the exported `plugins` array, initialized with an empty string and emitting browser `File` selections.
- Support single-file drag and drop, display selected filenames, and clear selections to `null` with a Delete button.
- Expose `lineCount` to configure control height, defaulting to three lines, and `filetypes` to validate extensions selected through the file picker.
- Distribute `tweakpane-plugin-file-import` through npm with standard and minified UMD builds exposing the `TweakpaneFileImportPlugin` browser global.

### Documentation

- Document browser and package registration, file-input configuration, and handling selection change events.

### Maintenance

- Establish TypeScript/Rollup builds, Sass compilation, linting, formatting, watch commands, and release-it tooling.

[0.1.0]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/releases/tag/0.1.0
[0.1.1]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/0.1.0...0.1.1
[0.1.2]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/0.1.1...0.1.2
[0.1.3]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/0.1.2...0.1.3
[0.1.4]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/0.1.3...0.1.4
[1.0.2]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/0.1.4...1.0.2
[1.1.0]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.0.2...1.1.0
[1.1.1]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.1.0...1.1.1
[1.1.2-beta.1]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.1.1...1.1.2-beta.1
[1.1.2-beta.2]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.1.2-beta.1...1.1.2-beta.2
[1.2.0-fork.1]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.1.2-beta.2...1.2.0-fork.1
[1.2.0]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.1.1...1.2.0
[1.2.0-fork.2]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.2.0-fork.1...1.2.0-fork.2
[1.2.0-fork.3]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.2.0-fork.2...1.2.0-fork.3
[1.2.0-fork.4]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.2.0-fork.3...1.2.0-fork.4
[1.2.0-fork.5]: https://github.com/kitschpatrol/tweakpane-plugin-file-import/compare/1.2.0-fork.4...1.2.0-fork.5
