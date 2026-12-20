"""Generate the private build manifest and add Pixuvo play tips to the disposable snapshot only."""
import json
import re
import sqlite3
import sys
from pathlib import Path

TIPS = Path(__file__).resolve().parents[2] / "data" / "play-tips"

# Compact instructions for sources that repeat the same text in both fields.
CONTROLS = {
    "plugjoy": "Drag each cable to the socket of the same color. Finish all connections before the timer runs out.",
    "funny-finds-hidden-object-game": "Move around the picture and select the hidden items on the list.",
    "find-the-dog": "Search the black and white scene and select the hidden dog.",
    "cats-block-puzzle": "Drag a cat onto the grid and drop it where its entire shape fits.",
    "nullify-merge-math": "Bring numbers and operators together until no symbols remain.",
    "backgammon": "Roll the dice, select a checker and use the rolled distances to bring your checkers home. Bear them all off first to win.",
    "geometry-arrow": "Steer the arrow through the cave. Avoid the spikes and reach the portal at the end.",
    "stealth-robbery-of-a-house-together": "Choose solo or local two-player mode. Avoid the guards and bring the collected items to the van.",
}


def tips():
    seen, texts = set(), set()
    for path in sorted(TIPS.glob("*.json")):
        for slug, tip in json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=list):
            if (not re.fullmatch(r"[a-z0-9-]+", slug) or slug in seen or tip in texts or len(tip.strip()) < 70):
                raise ValueError(f"{path}: invalid or duplicate tip for {slug}")
            seen.add(slug)
            texts.add(tip)
            yield slug, tip, path.name[:10] + "T00:00:00.000Z"


def build(db, manifest):
    # This runs after all production sync steps. A full guide always supersedes a short tip.
    added = 0
    with db:
        for slug, tip, date in tips():
            source = db.execute("""SELECT g.id, g.description, g.instructions FROM games g
                JOIN game_sources s ON s.id=g.primary_source_id
                WHERE g.slug=? AND g.status='published' AND s.status='active'
                  AND length(trim(g.description))>=95 AND length(trim(g.instructions))>=30""", (slug,)).fetchone()
            if source is None:
                continue
            gid, summary, how = source
            if summary.strip()[:65] == how.strip()[:65]:
                how = CONTROLS.get(slug, "")
            if not how:
                continue
            added += db.execute("""INSERT INTO game_editorial
                (game_id, lang, summary, how_to, tips_json, faq_json, updated_at)
                VALUES (?, 'en', ?, ?, ?, '[]', ?) ON CONFLICT(game_id,lang) DO NOTHING""",
                (gid, summary.strip(), how.strip(), json.dumps([tip]), date)).rowcount

    paths = []
    for (slug,) in db.execute("SELECT slug FROM games WHERE status='published' ORDER BY id"):
        if not re.fullmatch(r"[a-z0-9-]+", slug):
            raise ValueError("Invalid game slug in manifest")
        paths.append(f"/games/{slug}/")
    manifest.write_text("".join(p+"\n" for p in paths))
    total = db.execute("""SELECT count(*) FROM game_editorial e JOIN games g ON g.id=e.game_id
        WHERE e.lang='en' AND g.status='published' AND length(trim(e.summary))>0 AND length(trim(e.how_to))>0
        AND e.tips_json!='[]'""").fetchone()[0]
    print(f"Playable games: {len(paths)}, added original tips: {added}, games with tips and instructions: {total}")


if __name__ == "__main__":
    build(sqlite3.connect(sys.argv[1]), Path(sys.argv[2]))
