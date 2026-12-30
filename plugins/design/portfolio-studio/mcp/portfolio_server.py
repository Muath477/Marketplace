import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from audit_portfolio import audit_portfolio
from cliche_check import check_cliches
from glance_check import glance_check
from media_convert import convert_media
from palette_check import check_palette, make_palette
from repo_evidence import repo_evidence
from fact_check import check_facts
from markdown_profile import parse_profile_markdown
from project_scan import scan_local_projects
from scaffold_portfolio import scaffold_portfolio
from site_files import github_readme
from tool_list import TOOLS

SERVER_INFO = {"name": "portfolio-engine", "version": "3.0.0"}


def scaffold_tool(args):
    data = args.get("data") or parse_profile_markdown(args["markdown_path"])
    return scaffold_portfolio(data, args["output_dir"], args.get("theme"), args.get("pixel_pack_dir"))


def facts_tool(args):
    facts = args.get("facts_text") or Path(args["facts_path"]).read_text(encoding="utf-8")
    return check_facts(args["data"], facts)


HANDLERS = {
    "parse_profile_markdown": lambda args: parse_profile_markdown(args["markdown_path"]),
    "scan_local_projects": lambda args: scan_local_projects(args["root_dir"]),
    "scaffold_portfolio": scaffold_tool,
    "generate_github_readme": lambda args: {"readme": github_readme(args["data"])},
    "audit_portfolio": lambda args: audit_portfolio(args["html_path"]),
    "check_facts": facts_tool,
    "repo_evidence": lambda args: repo_evidence(args["repo_dir"]),
    "convert_media": lambda args: convert_media(args["clips"], args["output_dir"]),
    "make_palette": lambda args: make_palette(args.get("base_hue", 25), args.get("harmony", "spread"), args.get("mode", "light")),
    "check_palette": lambda args: check_palette(args["palette"]),
    "check_cliches": lambda args: check_cliches(args.get("site_dir"), args.get("concept_text", "")),
    "glance_check": lambda args: glance_check(args["image_path"], args.get("viewport_height", 900)),
}


def send(message):
    sys.stdout.write(json.dumps(message, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def call_tool(request_id, params):
    name = params.get("name")
    try:
        result = HANDLERS[name](params.get("arguments", {}))
        text = json.dumps(result, ensure_ascii=False, indent=2)
        send({"jsonrpc": "2.0", "id": request_id, "result": {"content": [{"type": "text", "text": text}]}})
    except Exception as error:
        message = f"Unknown tool: {name}" if name not in HANDLERS else f"Error: {error}"
        send({"jsonrpc": "2.0", "id": request_id, "result": {"isError": True, "content": [{"type": "text", "text": message}]}})


def answer(request):
    request_id, method = request.get("id"), request.get("method", "")
    if method == "initialize":
        result = {"protocolVersion": "2024-11-05", "serverInfo": SERVER_INFO, "capabilities": {"tools": {}}}
        send({"jsonrpc": "2.0", "id": request_id, "result": result})
    elif method == "tools/list":
        send({"jsonrpc": "2.0", "id": request_id, "result": {"tools": TOOLS}})
    elif method == "tools/call":
        call_tool(request_id, request.get("params", {}))
    elif request_id is not None and not method.startswith("notifications/"):
        send({"jsonrpc": "2.0", "id": request_id, "error": {"code": -32601, "message": f"Method not found: {method}"}})


def main():
    for line in sys.stdin:
        try:
            request = json.loads(line)
        except json.JSONDecodeError:
            continue
        answer(request)


if __name__ == "__main__":
    main()
