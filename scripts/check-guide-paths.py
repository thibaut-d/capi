"""Après le build web, lancer python scripts/check-guide-paths.py depuis la racine.

Vérifie les liens réellement produits dans les deux langues, même sans JavaScript.
"""
import json
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path("apps/web/dist")


def collection(name):
    return {f.stem: json.loads(f.read_bytes()) for f in Path("packages/content", name).glob("*.json")}


class Document(HTMLParser):
    def __init__(self, url):
        super().__init__()
        self.links = set()
        self.images = set()
        self.screens = []
        self.noindex = False
        self.searchable = False
        self.feed((ROOT / url.strip("/") / "index.html").read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "a":
            self.links.add(values.get("href", ""))
        if tag == "img":
            self.images.add(values.get("src"))
        if "data-screen" in values:
            self.screens.append(values.get("id"))
        if tag == "meta" and values.get("name") == "robots" and values.get("content") == "noindex":
            self.noindex = True
        if "data-pagefind-body" in values:
            self.searchable = True


def check(lang, paths, articles, chapters):
    guide = f"/{lang}/guide/"
    directory = Document(guide + "parcours/")
    explorer = Document(guide + "explorer/")
    reachable = set()
    for slug, chapter in chapters.items():
        if not chapter["sections"]:
            continue
        url = guide + "chapitre/" + slug + "/"
        assert url in explorer.links, url
        reachable.update(Document(url).links)

    steps = 0
    for slug, path in paths.items():
        url = guide + slug + "/"
        assert url in directory.links, url
        body = Document(url)
        if url in reachable:
            reachable.update(body.links)
        image = "/images/" + path["image"]
        assert image in body.images and image in directory.images and (ROOT / image[1:]).is_file(), image
        direct = slug in {"commencer", "des-moucherons-au-dessus-du-terreau"}
        base = guide + "page/" + ("" if direct else slug + "/")
        ids = [key for key in path["pages"] if key in articles]
        for i, key in enumerate(ids):
            steps += 1
            step = base + key + "/"
            assert step in body.links, step
            doc = Document(step)
            assert url in doc.links, step
            for index in (i - 1, i + 1):
                if 0 <= index < len(ids):
                    assert base + ids[index] + "/" in doc.links, step
            if not direct:
                assert doc.noindex and not doc.searchable, step
            excerpt = path.get("excerpts", {}).get(key)
            if excerpt:
                assert guide + "page/" + key + "/" in doc.links, step
                assert excerpt == doc.screens, step
            assert 3 <= len(doc.screens) <= 8, step

    missing = [key for key in articles if guide + "page/" + key + "/" not in reachable]
    assert not missing, missing
    print(f"{lang} — {len(chapters)} chapitres, {len(articles)} articles, {len(paths)} parcours et {steps} étapes vérifiés")


if __name__ == "__main__":
    published = {key for key, page in collection("pages").items() if page["status"] == "published"}
    for language in ("fr", "en"):
        check(language, collection("paths"), published, collection("chapters"))
