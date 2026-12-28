import argparse
import re
from collections import Counter
from pathlib import Path

LINK = re.compile(r"https?://(?:www\.)?([^/\s|)>\]]+)")


def table_rows(path):
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines():
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if line.strip().startswith("|") and len(cells) >= 3 and not set(line) <= set("|-: "):
            rows.append(cells)
    return rows


def column(header, name):
    for index, title in enumerate(header):
        if name in title.lower():
            return index
    return None


def cell(cells, index):
    if index is None or index >= len(cells):
        return ""
    return cells[index]


def count_sites(rows):
    sites = Counter()
    for cells in rows:
        match = LINK.search(" ".join(cells))
        if match:
            sites[match[1].lower()] += 1
    return sites


def mix_warnings(rows, tiers, domains, header):
    warnings = []
    top_domain, top_count = domains.most_common(1)[0] if domains else ("", 0)
    if top_count * 2 > len(rows):
        warnings.append(f"{top_count} of {len(rows)} rows rest on one site: {top_domain}")
    if tiers.get("1", 0) == 0:
        warnings.append("no tier 1 source: no official page, repo, standard or paper")
    tier_at = column(header, "tier")
    confidence_at = column(header, "confidence")
    for number, cells in enumerate(rows, 1):
        if cell(cells, tier_at) == "4" and cell(cells, confidence_at).lower() not in ("", "low"):
            warnings.append(f"row {number}: a tier 4 source cannot carry {cell(cells, confidence_at)} confidence")
    return warnings


def main():
    parser = argparse.ArgumentParser(description="show the tier and site mix of a research ledger and warn when it leans on one site or weak sources")
    parser.add_argument("ledger", type=Path)
    args = parser.parse_args()
    table = table_rows(args.ledger)
    if len(table) < 2:
        raise SystemExit("the ledger has no rows")
    header, rows = table[0], table[1:]
    tier_at = column(header, "tier")
    tiers = Counter(cell(cells, tier_at) or "none" for cells in rows)
    domains = count_sites(rows)
    print(f"{len(rows)} rows")
    print("tiers: " + ", ".join(f"tier {tier}: {count}" for tier, count in sorted(tiers.items())))
    print("sites: " + ", ".join(f"{site}: {count}" for site, count in domains.most_common(5)))
    warnings = mix_warnings(rows, tiers, domains, header)
    print("\n".join(warnings) or "the mix is balanced")
    raise SystemExit(1 if warnings else 0)


if __name__ == "__main__":
    main()
