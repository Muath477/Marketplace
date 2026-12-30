import json
import sys

from portfolio_server import HANDLERS

if __name__ == "__main__":
    name = sys.argv[1]
    arguments = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}
    print(json.dumps(HANDLERS[name](arguments), ensure_ascii=False, indent=2))
