import html

LABELS = {
    "projects": ("مشاريع مختارة", "Selected work"),
    "experience": ("الخبرة", "Experience"),
    "skills": ("أدوات أستخدمها", "Tools I use"),
    "now": ("وش أسوي الحين", "Now"),
    "about": ("عني", "About"),
    "contact": ("خلنا نتكلم", "Let's talk"),
    "problem": ("المشكلة", "Problem"),
    "build": ("وش بنيت", "What I built"),
    "result": ("وش تغير", "What changed"),
    "case": ("القصة كاملة", "Full story"),
    "view": ("شوف المشروع", "View project"),
    "code": ("الكود", "Code"),
    "resume": ("السيرة الذاتية", "Résumé"),
    "email": ("راسلني", "Email me"),
    "copy": ("انسخ الإيميل", "Copy email"),
    "copied": ("انتسخ", "Copied"),
    "theme": ("المظهر", "Theme"),
    "skip": ("تخطَّ إلى المحتوى", "Skip to content"),
}


def escape(value):
    return html.escape(str(value or ""), quote=True)


def pair(data, key):
    arabic = data.get(f"{key}_ar") or data.get(key) or data.get(f"{key}_en", "")
    english = data.get(f"{key}_en") or data.get(key) or arabic
    return arabic, english


def text_attributes(arabic, english, language):
    shown = arabic if language == "ar" else english
    return f'data-ar="{escape(arabic)}" data-en="{escape(english)}"', escape(shown)


def say(tag, data, key, language, extra=""):
    arabic, english = pair(data, key)
    if not arabic and not english:
        return ""
    attributes, shown = text_attributes(arabic, english, language)
    return f"<{tag} {attributes}{extra}>{shown}</{tag}>"


def label(tag, name, language, extra=""):
    arabic, english = LABELS[name]
    attributes, shown = text_attributes(arabic, english, language)
    return f"<{tag} {attributes}{extra}>{shown}</{tag}>"
