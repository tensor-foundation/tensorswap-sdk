# Contributing

## Managing dependencies

A new release has to be at least 7 days old before this project uses it. Most malicious releases are found and removed within that time.

pnpm enforces this with `minimumReleaseAge` in `pnpm-workspace.yaml`. The `examples` folder needs its own copy of that file, because pnpm does not apply the settings of a parent folder.

- `pnpm install`, `pnpm add` and `pnpm update` only accept versions that are old enough. `pnpm install` also checks the versions that are already in `pnpm-lock.yaml`. For a version that is too new, pnpm fails, or in a terminal asks whether to add it to `minimumReleaseAgeExclude`. Answer no unless it is a security fix that cannot wait (see below).
- Install scripts are blocked. If a new package has one, `pnpm install` fails until you list the package under `allowBuilds`. Use `false` unless the package does not work without its script, and read the script before you use `true`.
- If a security fix cannot wait, add that exact version to `minimumReleaseAgeExclude` and explain why in your pull request. Remove the entry once the version is 7 days old.

`pnpm audit` lists the packages with known vulnerabilities. To fix one:

1. Run `pnpm update <package>`.
2. If the old version is still there, `pnpm why <package>` shows which package asks for it. Update that one.
3. If that does not help either, add a line to `overrides` in `pnpm-workspace.yaml`, with a comment that names the package asking for the old version, and check that this package still works.
4. If no version has a fix, add the advisory to `audit.ignore` in the same file and explain why it does no harm here.

Do not use `pnpm audit --fix`. It also accepts versions that are less than 7 days old.

The "Dependencies" workflow runs on every pull request to `main`, and once a week because new vulnerabilities also turn up when nothing changes here. It fails if a version is too young, or if a package has a high or critical vulnerability.
