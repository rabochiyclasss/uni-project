#!/usr/bin/env python3
"""
Development tool, not part of the website; requires Pillow (pip install Pillow).

Converts source photos in design/source/photos/ (jpg, jpeg, png) into
3:2 center-cropped, metadata-stripped WebP variants (240, 480, 720, 960, 1440 px wide)
in src/assets/img/.
"""

from pathlib import Path
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    print("Error: Pillow is required. Install it with: pip install Pillow", file=sys.stderr)
    sys.exit(1)

ROOT_DIR = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT_DIR / "design" / "source" / "photos"
OUT_DIR = ROOT_DIR / "src" / "assets" / "img"

EXTENSIONS = {".jpg", ".jpeg", ".png"}
TARGETS = ((240, 160), (480, 320), (720, 480), (960, 640), (1440, 960))
WEBP_QUALITY = 75
WEBP_METHOD = 6


def center_crop_3_2(image):
    """Center-crop a PIL Image to an exact 3:2 aspect ratio."""
    width, height = image.size
    if width * 2 > height * 3:
        crop_w = (height * 3) // 2
        crop_h = height
    else:
        crop_w = width
        crop_h = (width * 2) // 3

    left = (width - crop_w) // 2
    top = (height - crop_h) // 2
    return image.crop((left, top, left + crop_w, top + crop_h))


def strip_metadata(image):
    """Convert image to RGB and drop all EXIF, GPS, and embedded metadata."""
    clean = ImageOps.exif_transpose(image)
    if clean.mode != "RGB":
        clean = clean.convert("RGB")
    clean.info.clear()
    return clean


def save_variant(cropped, stem, target_w, target_h):
    """Resize down (never upscaling) and save one stripped WebP variant."""
    if cropped.width >= target_w and cropped.height >= target_h:
        variant = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)
    else:
        variant = cropped.copy()

    variant.info.clear()
    out_path = OUT_DIR / f"{stem}-{target_w}.webp"
    variant.save(out_path, format="WEBP", quality=WEBP_QUALITY, method=WEBP_METHOD)
    size_kb = out_path.stat().st_size / 1024
    actual_w, actual_h = variant.size
    print(f"{out_path.relative_to(ROOT_DIR)} ({actual_w}x{actual_h}) — {size_kb:.1f} KB")
    return size_kb


def process_photo(path):
    """Generate 240, 480, 720, 960, and 1440 WebP files for one source photo."""
    too_small = False
    with Image.open(path) as raw:
        clean = strip_metadata(raw)
        orig_w, orig_h = clean.size

    cropped = center_crop_3_2(clean)
    if orig_w < 1440 or cropped.width < 1440:
        print(
            f"WARNING: {path.name} is {orig_w}x{orig_h} "
            f"(3:2 crop {cropped.width}x{cropped.height}) — smaller than 1440 px; not upscaling."
        )
        too_small = True

    total_kb = 0.0
    for target_w, target_h in TARGETS:
        total_kb += save_variant(cropped, path.stem, target_w, target_h)
    return len(TARGETS), total_kb, too_small


def list_source_photos():
    """Return sorted source image paths from design/source/photos/."""
    if not SRC_DIR.exists():
        return []
    return sorted(
        p for p in SRC_DIR.iterdir()
        if p.is_file() and p.suffix.lower() in EXTENSIONS
    )


def main():
    """Process all photos, print summary, and exit 1 if any source < 1440 px."""
    photos = list_source_photos()
    if not photos:
        print(f"No source photos (.jpg, .jpeg, .png) found in {SRC_DIR.relative_to(ROOT_DIR)}/")
        return 0

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    file_count = 0
    total_kb = 0.0
    has_small_source = False

    for photo in photos:
        count, kb, small = process_photo(photo)
        file_count += count
        total_kb += kb
        has_small_source = has_small_source or small

    print(f"\nSummary: {file_count} files written, {total_kb:.1f} KB total")
    return 1 if has_small_source else 0


if __name__ == "__main__":
    sys.exit(main())
