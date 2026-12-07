"""Atualiza o inventário da apresentação a partir da pasta que contém index.html."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parent
inputs = [root / name for name in ("index.html", "presenter.html", "sw.js")]
for folder in ("assets", "src"):
    inputs.extend(path for path in (root / folder).rglob("*") if path.is_file())
digest = hashlib.sha256()
names = []
for item in sorted(inputs):
    name = "./" + item.relative_to(root).as_posix()
    digest.update(name.encode())
    digest.update(item.read_bytes())
    names.append(name)
names.append("./")
(root / "offline-files.js").write_text("self.OFFLINE_VERSION=" + json.dumps(digest.hexdigest()[:16]) + ";\nself.OFFLINE_FILES=" + json.dumps(names, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
