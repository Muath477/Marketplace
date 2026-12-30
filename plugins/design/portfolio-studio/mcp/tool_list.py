PATH = {"type": "string"}
THEME = {"type": "string", "enum": ["pixel-arcade", "morning-editorial", "matte-slate", "swiss-minimal"]}


def tool(name, description, properties, required):
    return {"name": name, "description": description,
            "inputSchema": {"type": "object", "properties": properties, "required": required}}


TOOLS = [
    tool("parse_profile_markdown",
         "Read a profile.md (front matter, About, Now, Projects, Experience, Skills, each in Arabic and English) into portfolio data.",
         {"markdown_path": PATH}, ["markdown_path"]),
    tool("scan_local_projects",
         "List project folders under a root with their README excerpt, marker files and stack hints.",
         {"root_dir": PATH}, ["root_dir"]),
    tool("scaffold_portfolio",
         "Build the bilingual site. The layout comes from the profile's `layout` field: drawing (engineering sheets with color layers, "
         "an X-ray slider and permission gates), notebook (one column with case-study pages), sidebar (two columns) or classic (themes). "
         "Writes index.html, one page per project, styles, scripts, self-hosted fonts, media loops, llms.txt, 404, robots, sitemap and a GitHub profile README.",
         {"data": {"type": "object"}, "markdown_path": PATH, "output_dir": PATH, "theme": THEME, "pixel_pack_dir": PATH},
         ["output_dir"]),
    tool("generate_github_readme", "Write a GitHub profile README that matches the portfolio data.",
         {"data": {"type": "object"}}, ["data"]),
    tool("audit_portfolio",
         "Score a built index.html out of 100: viewport, lang and dir, title, description, canonical, Open Graph, social image, "
         "structured data, favicon, one h1, alt text, safe new tabs, skip link, reduced motion, real email, résumé, no skill bars, "
         "no placeholders, and the code weight.",
         {"html_path": PATH}, ["html_path"]),
    tool("check_facts",
         "List every number in the portfolio copy that does not appear in the person's own facts, so nothing is invented.",
         {"data": {"type": "object"}, "facts_text": {"type": "string"}, "facts_path": PATH}, ["data"]),
    tool("repo_evidence",
         "Find checkable proof in a repo: decision records, test functions, architecture docs and demo media.",
         {"repo_dir": PATH}, ["repo_dir"]),
    tool("convert_media", "Turn demo GIFs or videos into small looping MP4s with a poster image.",
         {"clips": {"type": "array", "items": {"type": "object", "properties": {"source": PATH, "name": {"type": "string"}, "poster_frame": {"type": "integer"}}}},
          "output_dir": PATH}, ["clips", "output_dir"]),
    tool("make_palette", "Make a comfortable five-hue palette in OKLCH with neutrals, measured contrast and comfort notes.",
         {"base_hue": {"type": "number"}, "harmony": {"type": "string", "enum": ["spread", "analogous", "split"]},
          "mode": {"type": "string", "enum": ["light", "dark"]}}, []),
    tool("check_palette", "Check a palette (bg, surface, text, muted, hues) for WCAG contrast, glare, halation and high chroma.",
         {"palette": {"type": "object"}}, ["palette"]),
    tool("check_cliches", "Find market clichés in a built site folder or a written concept.",
         {"site_dir": PATH, "concept_text": {"type": "string"}}, []),
    tool("glance_check", "Eye-before-reading test: blurred and grayscale copies of the first screen and where contrast pulls the eye first.",
         {"image_path": PATH, "viewport_height": {"type": "integer"}}, ["image_path"]),
]
