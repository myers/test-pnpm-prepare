# test-pnpm-prepare

Minimal test case to reproduce pnpm prepare script bug with git dependencies.

## The Bug

In pnpm v8.15.8, installing from GitHub correctly runs the `prepare` script:
```bash
pnpm add github:myers/test-pnpm-prepare
# ✅ dist/ folder is created
```

In pnpm v9.15.0+, the prepare script does not run:
```bash
pnpm add github:myers/test-pnpm-prepare
# ❌ dist/ folder is missing
```

## Related Issue

- https://github.com/pnpm/pnpm/issues/8868

## Testing

The package has a `prepare` script that runs `tsc` to build TypeScript.
The dist/ folder should be created during installation from GitHub.

```bash
# Install from GitHub
pnpm add github:myers/test-pnpm-prepare

# Check if build ran
ls node_modules/test-pnpm-prepare/dist/
```

## Local Testing

```bash
# Install dependencies
pnpm install

# Build
pnpm run build

# The dist/ folder should contain:
# - index.js
# - index.d.ts
# - index.js.map
# - index.d.ts.map
```
