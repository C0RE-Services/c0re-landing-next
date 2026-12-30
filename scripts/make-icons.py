"""Draw the c0re strength icon files used by the site.

Writes app/apple-icon.png and app/favicon.ico.
Run from the repository root: python3 scripts/make-icons.py
The shapes and colors match app/icon.svg.
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SIZE = 1024
SCALE = 2  # draw large, then shrink for smooth edges
TOP = (0xFF, 0x4E, 0x45)
BOTTOM = (0xD0, 0x0A, 0x3D)


def gradient(size: int) -> Image.Image:
    """Top-left to bottom-right fill, from (0, 0) to (0.9, 1)."""
    image = Image.new("RGB", (size, size))
    pixels = image.load()
    for y in range(size):
        for x in range(size):
            t = (0.9 * x / size + y / size) / (0.9 * 0.9 + 1)
            t = min(max(t, 0), 1)
            pixels[x, y] = tuple(
                round(a + (b - a) * t) for a, b in zip(TOP, BOTTOM)
            )
    return image


def glyph(size: int) -> Image.Image:
    """White ring and dumbbell, tilted 12 degrees."""
    k = size / SIZE
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)

    def box(x, y, w, h):
        return [x * k, y * k, (x + w) * k, (y + h) * k]

    draw.ellipse(box(173, 173, 678, 678), fill=255)
    draw.ellipse(box(274, 274, 476, 476), fill=0)
    for x, y, w, h, r in [
        (356, 477, 312, 70, 12),
        (370, 394, 74, 236, 24),
        (580, 394, 74, 236, 24),
        (313, 441, 40, 142, 17),
        (671, 441, 40, 142, 17),
    ]:
        draw.rounded_rectangle(box(x, y, w, h), radius=r * k, fill=255)
    return mask.rotate(12, resample=Image.BICUBIC)


def icon(rounded: bool) -> Image.Image:
    size = SIZE * SCALE
    image = gradient(size).convert("RGBA")
    white = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    image.paste(white, (0, 0), glyph(size))
    if rounded:
        corners = Image.new("L", (size, size), 0)
        ImageDraw.Draw(corners).rounded_rectangle(
            [0, 0, size - 1, size - 1], radius=230 * SCALE, fill=255
        )
        image.putalpha(corners)
    return image


def main() -> None:
    square = icon(rounded=False)
    rounded = icon(rounded=True)
    square.resize((180, 180), Image.LANCZOS).convert("RGB").save(
        ROOT / "app" / "apple-icon.png", optimize=True
    )
    rounded.resize((256, 256), Image.LANCZOS).save(
        ROOT / "app" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]
    )


if __name__ == "__main__":
    main()
