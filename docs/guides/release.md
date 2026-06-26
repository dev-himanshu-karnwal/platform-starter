# Release Process

1. Create changeset: `pnpm changeset`
2. Merge changeset PR to `main`
3. CI runs `changesets/action` to version packages
4. Tag and publish if packages are published externally

Apps version independently in their `package.json`.
