import re


def hex_to_rgb(value):
    value = value.strip().lstrip("#")
    if len(value) == 3:
        value = "".join(char * 2 for char in value)
    if not re.fullmatch(r"[0-9a-fA-F]{6}", value):
        raise ValueError(f"not a hex color: {value!r}")
    return tuple(int(value[index:index + 2], 16) for index in (0, 2, 4))


def channel_luminance(channel):
    scaled = channel / 255
    if scaled <= 0.03928:
        return scaled / 12.92
    return ((scaled + 0.055) / 1.055) ** 2.4


def luminance(rgb):
    red, green, blue = (channel_luminance(channel) for channel in rgb[:3])
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def contrast_ratio(first_rgb, second_rgb):
    first, second = luminance(first_rgb), luminance(second_rgb)
    lighter, darker = max(first, second), min(first, second)
    return (lighter + 0.05) / (darker + 0.05)


def readable_text_on(background_hex):
    background = hex_to_rgb(background_hex)
    dark, light = (15, 23, 42), (255, 255, 255)
    if contrast_ratio(background, dark) >= contrast_ratio(background, light):
        return "#0F172A"
    return "#FFFFFF"
