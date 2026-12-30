# Ignore starters

Every repository starts with this block, first:

```
AGENTS.md
CLAUDE.md
.cursorrules
.windsurfrules
.github/copilot-instructions.md
.claude/
```

Then secrets and operating system files, for every stack:

```
.env
.env.*
!.env.example
.DS_Store
Thumbs.db
*.log
```

Then the stack the project uses. Add only what the project really produces.

## Python

```
__pycache__/
*.pyc
.venv/
venv/
.pytest_cache/
.mypy_cache/
dist/
build/
*.egg-info/
```

## Node and web

```
node_modules/
dist/
build/
.next/
.nuxt/
coverage/
.vite/
```

## Flutter and Dart

```
.dart_tool/
build/
.flutter-plugins
.flutter-plugins-dependencies
```

## Java and Kotlin

```
target/
build/
.gradle/
*.class
.idea/
```

## Editors

```
.vscode/
.idea/
*.swp
```

Do not ignore a lock file (`package-lock.json`, `poetry.lock`, `pubspec.lock` for apps) unless he says so, and keep `.env.example` tracked.
