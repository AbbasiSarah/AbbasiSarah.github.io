"""Save the newest public Shorts from the SheCodesAI YouTube channel to _data/shorts.yml."""
import json
import re
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL = "UCj-phj96BMnCcNJg9zYeXcw"
OUT = "_data/shorts.yml"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def get(url, method="GET"):
    return urllib.request.urlopen(urllib.request.Request(url, method=method), timeout=20)


def feed():
    url = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL
    for attempt in range(5):
        try:
            return get(url).read()
        except urllib.error.URLError as e:
            print("feed attempt", attempt + 1, e)
            time.sleep(15)
    raise SystemExit("YouTube feed not available, keeping the current list")


def thumb(vid):
    for name in ("oar2", "maxresdefault"):
        url = f"https://i.ytimg.com/vi/{vid}/{name}.jpg"
        try:
            get(url, "HEAD")
            return url
        except urllib.error.URLError:
            pass
    return f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"


items = []
for e in ET.fromstring(feed()).findall("a:entry", NS):
    vid = e.findtext("yt:videoId", "", NS)
    link = e.find("a:link", NS).get("href", "")
    if "/shorts/" not in link or not re.fullmatch(r"[\w-]{11}", vid):
        continue
    title = re.sub(r"\s*#[A-Za-z]\w*", "", e.findtext("a:title", "", NS)).strip()
    items.append({"id": vid, "title": title, "date": e.findtext("a:published", "", NS)[:10], "thumb": thumb(vid)})
    if len(items) == 6:
        break
if not items:
    raise SystemExit("No Shorts in the feed, keeping the current list")
with open(OUT, "w", encoding="utf-8") as f:
    f.write("# Filled in automatically from YouTube. Do not edit by hand.\n")
    f.write(json.dumps(items, ensure_ascii=False, indent=2) + "\n")
print(len(items), "Shorts saved")
