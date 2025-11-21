# Publishing to npm

This guide explains how to publish dexcom-share-client to npm.

## Prerequisites

1. **npm account** - Create one at [npmjs.com](https://www.npmjs.com/signup)
2. **Verified email** - Verify your npm email address
3. **Clean build** - Ensure the package builds successfully

## Pre-Publishing Checklist

- [ ] All tests pass (`npm run test:quick`)
- [ ] Package builds successfully (`npm run build`)
- [ ] Version number is correct in `package.json`
- [ ] README.md is complete
- [ ] LICENSE file exists
- [ ] `.gitignore` is set up
- [ ] No credentials in code
- [ ] Repository URL is correct in `package.json`

## Step-by-Step Publishing

### 1. Update Package Information

Edit `package.json` and update:

```json
{
  "name": "dexcom-share-client",
  "version": "1.0.0",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR_USERNAME/dexcom-share-client.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/dexcom-share-client/issues"
  },
  "homepage": "https://github.com/YOUR_USERNAME/dexcom-share-client#readme"
}
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 2. Build the Package

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` folder.

### 3. Test the Package Locally

```bash
# Create a tarball
npm pack

# This creates: dexcom-share-client-1.0.0.tgz
# You can test it in another project:
# npm install ./dexcom-share-client-1.0.0.tgz
```

### 4. Login to npm

```bash
npm login
```

Enter your:
- Username
- Password
- Email
- One-time password (if 2FA is enabled)

### 5. Publish to npm

```bash
# Dry run first (see what will be published)
npm publish --dry-run

# Actually publish
npm publish
```

If the package name is already taken, you'll need to either:
- Choose a different name (update `package.json`)
- Publish as a scoped package: `@yourusername/dexcom-share-client`

### 6. Verify Publication

Visit: `https://www.npmjs.com/package/dexcom-share-client`

## Publishing as a Scoped Package

If `dexcom-share-client` is taken, use a scoped package:

1. Update `package.json`:
```json
{
  "name": "@yourusername/dexcom-share-client"
}
```

2. Publish with public access:
```bash
npm publish --access public
```

## Updating the Package

When you make changes:

1. **Update version** in `package.json`:
   - Patch: `1.0.0` → `1.0.1` (bug fixes)
   - Minor: `1.0.0` → `1.1.0` (new features)
   - Major: `1.0.0` → `2.0.0` (breaking changes)

2. **Build and publish**:
```bash
npm run build
npm publish
```

Or use npm version:
```bash
npm version patch  # or minor, or major
npm publish
```

## Publishing to GitHub

### 1. Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name: `dexcom-share-client`
3. Description: "Complete TypeScript port of pydexcom - Dexcom Share API client"
4. Public repository
5. Don't initialize with README (you already have one)

### 2. Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Complete pydexcom port v1.0.0"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/dexcom-share-client.git

# Push
git branch -M main
git push -u origin main
```

### 3. Update package.json URLs

After creating the GitHub repo, update `package.json` with the correct URLs.

## What Gets Published

The published package includes:
- ✅ `dist/` folder (compiled JavaScript)
- ✅ `README.md`
- ✅ `LICENSE`
- ✅ `CHANGELOG.md`
- ✅ `package.json`
- ❌ `src/` folder (excluded by .npmignore)
- ❌ `node_modules/` (excluded)
- ❌ `.env` files (excluded)
- ❌ Test files (excluded)

## After Publishing

1. **Add npm badge** to README:
```markdown
[![npm version](https://badge.fury.io/js/dexcom-share-client.svg)](https://www.npmjs.com/package/dexcom-share-client)
```

2. **Create a GitHub release**:
   - Go to your repo → Releases → Create new release
   - Tag: `v1.0.0`
   - Title: `v1.0.0 - Complete pydexcom port`
   - Description: Copy from CHANGELOG.md

3. **Test installation**:
```bash
npm install dexcom-share-client
```

## Troubleshooting

### "Package name already exists"
- Choose a different name, or
- Use a scoped package: `@yourusername/dexcom-share-client`

### "You must verify your email"
- Check your email and click the verification link
- Or run: `npm profile get`

### "You need to authorize this machine"
- Run `npm login` again
- Enable 2FA on your npm account for better security

### "403 Forbidden"
- Make sure you're logged in: `npm whoami`
- Check package name isn't taken: `npm view dexcom-share-client`

## Quick Reference

```bash
# Build
npm run build

# Test
npm run test:quick

# Check what will be published
npm publish --dry-run

# Publish
npm publish

# Update version and publish
npm version patch && npm publish
```

## Success!

Once published, anyone can install your package:

```bash
npm install dexcom-share-client
```

And use it:

```typescript
import DexcomShare from "dexcom-share-client";

const dexcom = new DexcomShare({
  username: "user",
  password: "pass"
});

const reading = await dexcom.getCurrentGlucoseReading();
console.log(reading);
```

Congratulations on creating a complete, production-ready npm package! 🎉
