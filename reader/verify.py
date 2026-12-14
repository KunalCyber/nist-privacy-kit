"""Verify the practitioner files against the published hashes and the reader."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile

reader = Path(__file__).resolve().parent
kit = reader.parent / "kit"
manifest = (reader / "manifest.js").read_text(encoding="utf-8")
bundle = json.loads(manifest.split("=", 1)[1].strip().rstrip(";"))
checks = (kit / "SHA256SUMS.txt").read_text(encoding="utf-8").splitlines()
hashes = {line[66:]: line[:64] for line in checks}

def digest(stream):
    h = hashlib.sha256()
    for block in iter(lambda: stream.read(1024 * 1024), b""):
        h.update(block)
    return h.hexdigest()

def verify():
    if len(hashes) != 6 or set(hashes) != {f["file"] for f in bundle.values()}:
        raise SystemExit("Unexpected file list")
    for item in bundle.values():
        name = item["file"]
        file = kit / name
        with file.open("rb") as stream:
            if (digest(stream) != hashes[name] or hashes[name] != item["digest"]
                    or file.stat().st_size != item["bytes"]):
                raise SystemExit(f"Mismatch in {name}")
        print(f"OK  {name}")
    with ZipFile(kit / bundle["kit"]["file"]) as archive:
        expected = {bundle[k]["file"] for k in ("guide", "workbook", "map", "cubbon")}
        if len(archive.namelist()) != 4 or set(archive.namelist()) != expected:
            raise SystemExit("Unexpected ZIP contents")
        for name in expected:
            with archive.open(name) as stream:
                if digest(stream) != hashes[name]:
                    raise SystemExit(f"ZIP mismatch in {name}")
        print("OK  ZIP contents match the four individual downloads")

if __name__ == "__main__":
    verify()
