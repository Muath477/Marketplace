ZOOM_IN_SECONDS = 0.5
ZOOM_OUT_SECONDS = 0.7
DRIFT_PER_SECOND = 0.006
DRIFT_LIMIT = 0.04


def clamp(value, low=0.0, high=1.0):
    return max(low, min(high, value))


def ease_out(p):
    return 1 - (1 - p) ** 3


def ease_in_out(p):
    return 4 * p ** 3 if p < 0.5 else 1 - (-2 * p + 2) ** 3 / 2


def ease_back(p):
    return 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2


def progress(now, start, length):
    if length <= 0:
        return 1.0 if now >= start else 0.0
    return clamp((now - start) / length)


def blend(a, b, p):
    return a + (b - a) * p


def move_length(before, after):
    if "for" in after:
        return after["for"]
    return ZOOM_IN_SECONDS if after["zoom"] > before["zoom"] else ZOOM_OUT_SECONDS


def move_ease(before, after):
    return ease_out if after["zoom"] > before["zoom"] else ease_in_out


def camera_at(keys, now):
    view = dict(keys[0])
    settled = keys[0]["at"]
    for before, after in zip(keys, keys[1:]):
        length = move_length(before, after)
        p = move_ease(before, after)(progress(now, after["at"], length))
        for name in ("x", "y", "zoom"):
            view[name] = blend(view[name], after[name], p)
        if now >= after["at"]:
            settled = after["at"] + length
    drift = clamp((now - settled) * DRIFT_PER_SECOND, 0, DRIFT_LIMIT)
    view["zoom"] *= 1 + drift
    return view
