FUNCTION_WARN = 20
FUNCTION_BLOCK = 35
FILE_WARN = 120
FILE_BLOCK = 200
STYLE_FILE_WARN = 250
LINE_WIDTH_WARN = 100
NESTING_WARN = 3
NESTING_BLOCK = 4
PARAMETERS_WARN = 4
PARAMETERS_BLOCK = 6
CHAIN_WARN = 3

CODE_EXTENSIONS = {
    ".py": "python",
    ".js": "javascript",
    ".mjs": "javascript",
    ".jsx": "javascript",
    ".ts": "javascript",
    ".tsx": "javascript",
    ".sh": "shell",
    ".css": "style",
    ".html": "markup",
    ".json": "json",
}
SKIPPED_FOLDERS = {".git", "node_modules", "__pycache__", "venv", ".venv", "dist", "build", ".next"}
SKIPPED_FILES = {"package-lock.json", "yarn.lock", "pnpm-lock.yaml", "poetry.lock"}
AI_INSTRUCTION_FILES = {
    "AGENTS.md",
    "CLAUDE.md",
    ".cursorrules",
    ".windsurfrules",
    "copilot-instructions.md",
}
GENERIC_FUNCTION_NAMES = {
    "handleData",
    "handle_data",
    "processItem",
    "process_item",
    "processData",
    "process_data",
    "manageState",
    "manage_state",
    "executeOperation",
    "execute_operation",
    "helper",
    "doStuff",
    "do_stuff",
}
GENERIC_FILE_NAMES = {"utils", "helpers", "common", "misc", "manager", "helper"}
VAGUE_VARIABLE_NAMES = {"data", "result", "temp", "tmp", "obj", "thing", "stuff", "item"}
PLACEHOLDER_WORDS = ("TODO", "FIXME", "lorem ipsum", "your_api_key_here")
