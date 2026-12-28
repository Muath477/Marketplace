import html

ARABIC_INDIC = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def apply_digits(text, digits_mode):
    if digits_mode == "arabic-indic":
        return text.translate(ARABIC_INDIC)
    return text


def clean(text, digits_mode):
    escaped = html.escape(apply_digits(str(text), digits_mode).strip())
    return escaped.replace("\n", "<br>")


def attribute(text):
    return html.escape(str(text), quote=True)
