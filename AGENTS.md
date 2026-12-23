# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep the `Dockerfile`; do not switch the manifest to `dockerTag`.** The upstream image has
  no `CMD`, no `/etc/passwd` and no `/proc`, so the pack and the daemons both fail without it. The upstream
  version is pinned on the `FROM` line, not in `startos/manifest/index.ts`.
- **Change `clientAddresses` in `connection-details` whenever the OS's address rules change.** A
  port-range binding has no filled `addressInfo`, so the action reapplies those rules itself.
