import re

PLACEHOLDERS = [r"lorem\s+ipsum", r"\bTODO\b", r"\bTBD\b", r"\[Your Name\]", r"example\.com", r"placeholder text"]


def has(pattern, html):
    return bool(re.search(pattern, html, re.I | re.S))


def images_missing_alt(html):
    return [tag for tag in re.findall(r"<img\b[^>]*>", html) if not re.search(r'\balt="[^"]+"', tag)]


def unsafe_blank_links(html):
    blank = re.findall(r"<a\b[^>]*target=\"_blank\"[^>]*>", html)
    return [tag for tag in blank if "noopener" not in tag]


def h1_count(html):
    return len(re.findall(r"<h1\b", html))


CHECKS = [
    ("viewport", 10, lambda html, css: 'name="viewport"' in html, "Add <meta name=\"viewport\">."),
    ("lang_and_dir", 10, lambda html, css: has(r'<html[^>]+lang="[^"]+"[^>]+dir="(rtl|ltr)"', html), "Set lang and dir on <html>."),
    ("title", 6, lambda html, css: has(r"<title>[^<]+</title>", html), "Write a <title> with name and role."),
    ("description", 6, lambda html, css: has(r'<meta name="description" content="[^"]+"', html), "Add a meta description."),
    ("canonical", 3, lambda html, css: 'rel="canonical"' in html, "Add a canonical link."),
    ("open_graph", 6, lambda html, css: 'og:title' in html and 'og:description' in html, "Add og:title and og:description."),
    ("social_image", 5, lambda html, css: 'og:image' in html, "Add og:image (the pixel social card)."),
    ("structured_data", 4, lambda html, css: 'application/ld+json' in html, "Add Person structured data."),
    ("favicon", 4, lambda html, css: 'rel="icon"' in html, "Add a favicon (the pixel favicon)."),
    ("one_h1", 6, lambda html, css: h1_count(html) == 1, "Use exactly one <h1>."),
    ("image_alt", 8, lambda html, css: not images_missing_alt(html), "Give every <img> a real alt."),
    ("safe_new_tabs", 4, lambda html, css: not unsafe_blank_links(html), "Add rel=\"noopener noreferrer\" to target=_blank links."),
    ("skip_link", 3, lambda html, css: 'href="#main"' in html, "Add a skip link to #main."),
    ("reduced_motion", 5, lambda html, css: "prefers-reduced-motion" in css, "Stop motion under prefers-reduced-motion."),
    ("real_email", 4, lambda html, css: "mailto:" in html, "Show a real email link, not only a form."),
    ("resume_link", 3, lambda html, css: has(r"resume|cv|السيرة", html), "Link the résumé on the first screen."),
    ("no_skill_bars", 3, lambda html, css: not has(r"skill-bar|progress-bar|width:\s*\d+%\s*;?\s*\"\s*>\s*</div>", html), "Drop skill bars."),
]


def run_checks(html, css):
    results, issues, score = {}, [], 0
    for name, weight, passes, fix in CHECKS:
        results[name] = bool(passes(html, css))
        score += weight if results[name] else 0
        if not results[name]:
            issues.append(fix)
    leaks = [pattern for pattern in PLACEHOLDERS if re.search(pattern, html, re.I)]
    results["no_placeholders"] = not leaks
    score += 0 if leaks else 10
    if leaks:
        issues.append(f"Remove placeholder text: {leaks}")
    return results, issues, score
