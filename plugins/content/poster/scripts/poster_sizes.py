MM_PER_INCH = 25.4

PAPER_SIZES_MM = {
    "A0": (841, 1189),
    "A1": (594, 841),
    "A2": (420, 594),
    "A3": (297, 420),
    "A4": (210, 297),
    "A5": (148, 210),
    "B1": (707, 1000),
    "B2": (500, 707),
    "50x70": (500, 700),
    "70x100": (700, 1000),
    "24x36in": (610, 914),
    "18x24in": (457, 610),
    "11x17in": (279, 432),
    "rollup": (850, 2000),
}

SCREEN_SIZES_PX = {
    "instagram-post": (1080, 1350),
    "instagram-story": (1080, 1920),
    "square": (1080, 1080),
    "x-post": (1600, 900),
    "linkedin-post": (1200, 1500),
    "screen-16x9": (1920, 1080),
}

SCREEN_DPI = 96


def screen_size_mm(name):
    width_px, height_px = SCREEN_SIZES_PX[name]
    return width_px * MM_PER_INCH / SCREEN_DPI, height_px * MM_PER_INCH / SCREEN_DPI


def resolve_trim_mm(size, orientation):
    if isinstance(size, dict):
        width, height = size["width_mm"], size["height_mm"]
    elif size in PAPER_SIZES_MM:
        width, height = PAPER_SIZES_MM[size]
    elif size in SCREEN_SIZES_PX:
        width, height = screen_size_mm(size)
    else:
        known = ", ".join(list(PAPER_SIZES_MM) + list(SCREEN_SIZES_PX))
        raise ValueError(f"unknown size {size!r}, use one of: {known} or a width_mm/height_mm object")
    if orientation == "landscape" and width < height:
        width, height = height, width
    if orientation == "portrait" and width > height:
        width, height = height, width
    return width, height


def is_screen_size(size):
    return isinstance(size, str) and size in SCREEN_SIZES_PX


def required_dpi(viewing_distance_m):
    if viewing_distance_m <= 0.7:
        return 300
    if viewing_distance_m <= 1.5:
        return 200
    if viewing_distance_m <= 3:
        return 150
    return 100


def min_headline_pt(viewing_distance_m):
    return max(24, 40 * viewing_distance_m)


def min_body_pt(viewing_distance_m):
    return max(9, 14 * viewing_distance_m)


MIN_FINE_PRINT_PT = 7


MAX_SCAN_DISTANCE_M = 0.5


def min_qr_mm(viewing_distance_m):
    scan_distance_m = min(viewing_distance_m, MAX_SCAN_DISTANCE_M)
    return max(20, scan_distance_m * 1000 / 10)


DEFAULT_DISTANCE_M = {"A0": 3, "A1": 2, "A2": 1.5, "A3": 1, "A4": 0.6, "A5": 0.4, "B1": 3, "B2": 2, "50x70": 2, "70x100": 3, "24x36in": 2, "18x24in": 1.5, "11x17in": 0.8, "rollup": 3}


def default_distance_m(size):
    if isinstance(size, str) and size in DEFAULT_DISTANCE_M:
        return DEFAULT_DISTANCE_M[size]
    if is_screen_size(size):
        return 0.5
    return 2


def natural_orientation(size):
    if is_screen_size(size):
        width, height = SCREEN_SIZES_PX[size]
        return "landscape" if width > height else "portrait"
    return "portrait"
