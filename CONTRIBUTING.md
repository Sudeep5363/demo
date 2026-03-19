# Contributing to Dress Collection

Thank you for your interest in contributing! 🎉  
Please take a moment to read the following guidelines before submitting a pull request.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)

---

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

---

## How to Contribute

### Reporting Bugs

1. Check the [Issues](https://github.com/Sudeep5363/demo/issues) page to make sure the bug hasn't already been reported.
2. Open a new issue and include:
   - A clear, descriptive title
   - Steps to reproduce the problem
   - Expected vs actual behaviour
   - Screenshots if applicable
   - Browser/OS version

### Suggesting Features

Open an issue with the label `enhancement` and describe:
- The problem you are trying to solve
- Your proposed solution
- Any alternatives you considered

### Submitting Code

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes following the [Conventional Commits](https://www.conventionalcommits.org/) spec
4. Push to your fork and open a Pull Request against `main`

---

## Development Setup

```bash
# Clone your fork
git clone https://github.com/<your-username>/demo.git
cd demo

# Install dependencies
npm install

# Start the dev server
npm start
```

---

## Pull Request Process

1. Ensure your branch is up to date with `main` before opening a PR.
2. Update [CHANGELOG.md](CHANGELOG.md) under the `[Unreleased]` section.
3. Make sure your code passes any existing linting rules.
4. Request a review from a maintainer.
5. PRs are merged after at least one approval.

---

## Coding Standards

- **JavaScript**: ES6+ features; use `const`/`let`, arrow functions, and destructuring.
- **React**: Functional components and hooks only (no class components).
- **CSS**: Use existing CSS variables and class naming conventions; avoid inline styles.
- **Commits**: Follow [Conventional Commits](https://www.conventionalcommits.org/) — e.g. `feat:`, `fix:`, `docs:`, `chore:`.
