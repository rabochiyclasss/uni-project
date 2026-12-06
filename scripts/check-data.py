#!/usr/bin/env python3
"""Validate all mock JSON datasets in src/data/ against PRD §3.4 and P0-C."""

from collections import Counter
from datetime import date, datetime
import json
from pathlib import Path
import re
import sys

DATA_DIR = Path(__file__).resolve().parent.parent / "src" / "data"
KEBAB_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

ALLOWED_IMAGES = {
    "assets/img/mill-colonnade",
    "assets/img/market-colonnade",
    "assets/img/hot-spring",
    "assets/img/park-colonnade",
    "assets/img/diana-lookout",
    "assets/img/deer-jump",
    "assets/img/becher-museum",
    "assets/img/moser-glass",
    "assets/img/old-town",
    "assets/img/concert-hall",
    "assets/img/spa-hotel",
    "assets/img/forest-trail",
}

SIGHT_SECTIONS = {"history", "springs", "howToGetThere", "tips", "bestTime", "accessibility"}
SIGHT_CATEGORIES = {"colonnades-springs", "museums", "viewpoints"}
PLACE_CATEGORIES = {"colonnades-springs", "parking", "viewpoints", "tourist-info", "museums"}
NEWS_CATEGORIES = {"city", "festivals", "culture", "travel-tips", "spa-wellness"}
EVENT_CATEGORIES = {"concerts", "festivals", "exhibitions", "spa"}
DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def is_number(value):
    """Return True for int/float while rejecting booleans."""
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def check_type(value, expected):
    """Check a single value against a named schema type."""
    if expected == "str":
        return isinstance(value, str) and len(value.strip()) > 0
    if expected == "number":
        return is_number(value)
    if expected == "bool":
        return isinstance(value, bool)
    if expected == "list":
        return isinstance(value, list)
    if expected == "dict":
        return isinstance(value, dict)
    if expected == "str_or_null":
        return value is None or (isinstance(value, str) and len(value.strip()) > 0)
    return False


def record(results, ok, message):
    """Print one OK/FAIL line and record the boolean outcome."""
    prefix = "OK" if ok else "FAIL"
    print(f"{prefix} {message}")
    results.append(ok)


def load_items(filename, results):
    """Load a JSON file and verify top-level { 'items': [...] } structure."""
    path = DATA_DIR / filename
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        record(results, False, f"{filename}: valid JSON ({exc})")
        return None
    valid = isinstance(data, dict) and set(data.keys()) == {"items"} and isinstance(data["items"], list)
    record(results, valid, f"{filename}: valid JSON with top-level 'items' list")
    return data["items"] if valid else None


def check_schema(filename, items, schema, results):
    """Verify every item has exact required keys and matching value types."""
    bad = []
    expected_keys = set(schema.keys())
    for idx, item in enumerate(items):
        if not isinstance(item, dict) or set(item.keys()) != expected_keys:
            bad.append(f"#{idx} keys")
            continue
        for key, expected in schema.items():
            if not check_type(item[key], expected):
                bad.append(f"{item.get('id', idx)}.{key}")
    record(results, not bad, f"{filename}: exact fields and types" + (f" ({', '.join(bad[:5])})" if bad else ""))


def check_unique_ids(filename, items, results):
    """Verify all item ids are unique lower-case kebab-case strings."""
    ids = [item.get("id") for item in items if isinstance(item, dict)]
    bad_fmt = [i for i in ids if not isinstance(i, str) or not KEBAB_RE.match(i)]
    ok = len(ids) == len(set(ids)) and not bad_fmt
    record(results, ok, f"{filename}: unique kebab-case ids ({len(ids)} items)")
    return set(ids)


def check_coords(filename, items, results):
    """Verify all lat/lng pairs lie within Karlovy Vary bounds."""
    bad = [
        item.get("id") for item in items
        if not (is_number(item.get("lat")) and is_number(item.get("lng"))
                and 50.18 <= item["lat"] <= 50.26 and 12.80 <= item["lng"] <= 12.95)
    ]
    record(results, not bad, f"{filename}: lat/lng inside Karlovy Vary" + (f" ({bad})" if bad else ""))


def check_images(filename, items, results):
    """Verify every image field uses one of the 12 allowed base paths."""
    bad = [item.get("image") for item in items if item.get("image") not in ALLOWED_IMAGES]
    record(results, not bad, f"{filename}: allowed image base names" + (f" ({bad})" if bad else ""))


def validate_sights(items, results):
    """Run all PRD §3.4 and P0-C checks for sights.json."""
    schema = {
        "id": "str", "name": "str", "category": "str", "shortText": "str",
        "image": "str", "imageAlt": "str", "lat": "number", "lng": "number",
        "entry": "str", "openingHours": "str", "springsCount": "number",
        "accessibility": "str", "sections": "dict", "nearby": "list",
    }
    check_schema("sights.json", items, schema, results)
    sight_ids = check_unique_ids("sights.json", items, results)
    check_coords("sights.json", items, results)
    check_images("sights.json", items, results)
    record(results, len(items) >= 8, f"sights.json: minimum 8 sights (found {len(items)})")
    bad_cat = [s["id"] for s in items if s.get("category") not in SIGHT_CATEGORIES]
    record(results, not bad_cat, f"sights.json: valid categories" + (f" ({bad_cat})" if bad_cat else ""))
    bad_sec = [
        s["id"] for s in items
        if not isinstance(s.get("sections"), dict)
        or set(s["sections"].keys()) != SIGHT_SECTIONS
        or not all(check_type(v, "str") for v in s["sections"].values())
    ]
    record(results, not bad_sec, f"sights.json: all 6 section texts filled")
    bad_near = [
        s["id"] for s in items
        if not s.get("nearby") or any(n not in sight_ids or n == s["id"] for n in s["nearby"])
    ]
    record(results, not bad_near, f"sights.json: all nearby ids exist in sights.json")
    return sight_ids


def validate_places(items, sight_ids, results):
    """Run all PRD §3.4 and P0-C checks for places.json."""
    schema = {
        "id": "str", "name": "str", "category": "str", "shortText": "str",
        "openingHours": "str", "lat": "number", "lng": "number", "sightId": "str_or_null",
    }
    check_schema("places.json", items, schema, results)
    check_unique_ids("places.json", items, results)
    check_coords("places.json", items, results)
    record(results, len(items) >= 20, f"places.json: minimum 20 places (found {len(items)})")
    counts = Counter(p.get("category") for p in items)
    cat_ok = set(counts.keys()) == PLACE_CATEGORIES and all(counts[c] >= 3 for c in PLACE_CATEGORIES)
    record(results, cat_ok, f"places.json: >= 3 per category ({dict(counts)})")
    bad_ref = [p["id"] for p in items if p.get("sightId") is not None and p["sightId"] not in sight_ids]
    record(results, not bad_ref, f"places.json: all non-null sightId values exist in sights.json")


def validate_news(items, results):
    """Run all PRD §3.4 and P0-C checks for news.json."""
    schema = {
        "id": "str", "title": "str", "date": "str", "category": "str",
        "excerpt": "str", "body": "list", "image": "str", "imageAlt": "str", "featured": "bool",
    }
    check_schema("news.json", items, schema, results)
    check_unique_ids("news.json", items, results)
    check_images("news.json", items, results)
    record(results, len(items) >= 14, f"news.json: minimum 14 articles (found {len(items)})")
    counts = Counter(n.get("category") for n in items)
    cat_ok = set(counts.keys()) == NEWS_CATEGORIES and all(counts[c] >= 2 for c in NEWS_CATEGORIES)
    record(results, cat_ok, f"news.json: >= 2 per category ({dict(counts)})")
    featured = sum(1 for n in items if n.get("featured") is True)
    record(results, featured == 1, f"news.json: exactly 1 featured article (found {featured})")
    dates_ok = all(parse_iso_date(n.get("date")) is not None for n in items)
    body_ok = all(len(n.get("body", [])) >= 1 and all(check_type(p, "str") for p in n["body"]) for n in items)
    record(results, dates_ok and body_ok, "news.json: valid ISO dates and non-empty body paragraphs")


def parse_iso_date(value):
    """Parse an ISO date string or return None."""
    try:
        return date.fromisoformat(value) if isinstance(value, str) else None
    except ValueError:
        return None


def parse_iso_datetime(value):
    """Parse an ISO datetime string or return None."""
    try:
        return datetime.fromisoformat(value) if isinstance(value, str) else None
    except ValueError:
        return None


def validate_events(items, results):
    """Run all PRD §3.4 and P0-C checks for events.json."""
    schema = {
        "id": "str", "title": "str", "start": "str", "end": "str", "venue": "str",
        "lat": "number", "lng": "number", "category": "str", "description": "str",
        "image": "str", "imageAlt": "str",
    }
    check_schema("events.json", items, schema, results)
    check_unique_ids("events.json", items, results)
    check_coords("events.json", items, results)
    check_images("events.json", items, results)
    record(results, len(items) >= 10, f"events.json: minimum 10 events (found {len(items)})")
    bad_cat = [e["id"] for e in items if e.get("category") not in EVENT_CATEGORIES]
    record(results, not bad_cat, "events.json: valid categories")
    now = datetime.now()
    parsed = [(parse_iso_datetime(e.get("start")), parse_iso_datetime(e.get("end"))) for e in items]
    iso_ok = all(s and en and en > s for s, en in parsed)
    future_ok = iso_ok and all(s > now for s, _ in parsed)
    months = {(s.year, s.month) for s, _ in parsed if s}
    record(results, iso_ok, "events.json: valid ISO start/end with end > start")
    record(results, future_ok, "events.json: all events are in the future")
    record(results, len(months) >= 3, f"events.json: >= 3 distinct months (found {len(months)})")


def check_hours_entry(entry):
    """Validate one day entry in info-points.json hours."""
    if not isinstance(entry, dict) or not check_type(entry.get("day"), "str"):
        return False
    if set(entry.keys()) == {"day", "closed"}:
        return entry["closed"] is True
    if set(entry.keys()) == {"day", "open", "close"}:
        return check_type(entry["open"], "str") and check_type(entry["close"], "str")
    return False


def validate_info_points(items, results):
    """Run all PRD §3.4 and P0-C checks for info-points.json."""
    schema = {
        "id": "str", "name": "str", "isMain": "bool", "address": "str",
        "phone": "str", "email": "str", "lat": "number", "lng": "number", "hours": "list",
    }
    check_schema("info-points.json", items, schema, results)
    check_unique_ids("info-points.json", items, results)
    check_coords("info-points.json", items, results)
    main_count = sum(1 for i in items if i.get("isMain") is True)
    other_count = len(items) - main_count
    record(results, main_count == 1 and other_count >= 2,
           f"info-points.json: 1 isMain + >= 2 others (found {main_count} main, {other_count} others)")
    hours_ok = all(
        [h.get("day") for h in i.get("hours", [])] == DAYS
        and all(check_hours_entry(h) for h in i["hours"])
        for i in items
    )
    record(results, hours_ok, "info-points.json: valid 7-day hours (open/close or closed: true)")


def main():
    """Run all dataset validations, print summary, and return exit code."""
    results = []
    sights = load_items("sights.json", results)
    sight_ids = validate_sights(sights, results) if sights is not None else set()

    places = load_items("places.json", results)
    if places is not None:
        validate_places(places, sight_ids, results)

    news = load_items("news.json", results)
    if news is not None:
        validate_news(news, results)

    events = load_items("events.json", results)
    if events is not None:
        validate_events(events, results)

    info_points = load_items("info-points.json", results)
    if info_points is not None:
        validate_info_points(info_points, results)

    passed = sum(1 for r in results if r)
    failed = len(results) - passed
    print(f"\nSummary: {passed} passed, {failed} failed ({len(results)} total)")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
