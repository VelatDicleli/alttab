from pathlib import Path
import base64
import gzip
import hashlib
import json
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
PKG = ROOT / ".tmp-verify" / "node_modules" / "@mediapipe" / "tasks-vision"
OUT = Path(__file__).with_name("rps-assets.js")

MODEL_PATH = ROOT / ".tmp-verify" / "hand_landmarker.task"
MODEL_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"
MODEL_SHA256 = "fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1"

ASSETS = {
    "LOADER_GZ_B64": PKG / "wasm" / "vision_wasm_internal.js",
    "WASM_GZ_B64": PKG / "wasm" / "vision_wasm_internal.wasm",
    "MODEL_GZ_B64": MODEL_PATH,
}


def wrap_b64(data: bytes, width: int = 120) -> str:
    text = base64.b64encode(data).decode("ascii")
    return "\n".join(text[i:i + width] for i in range(0, len(text), width))


def ensure_model() -> None:
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    if not MODEL_PATH.exists():
        print("hand_landmarker.task indiriliyor…")
        urllib.request.urlretrieve(MODEL_URL, MODEL_PATH)
    digest = hashlib.sha256(MODEL_PATH.read_bytes()).hexdigest()
    if digest != MODEL_SHA256:
        raise SystemExit(f"Model bütünlük doğrulaması başarısız: {digest}")


def main() -> None:
    ensure_model()
    missing = [str(path) for path in ASSETS.values() if not path.exists()]
    if missing:
        raise SystemExit("Eksik varlıklar:\n" + "\n".join(missing))

    meta = {}
    chunks = []
    for name, path in ASSETS.items():
        raw = path.read_bytes()
        packed = gzip.compress(raw, compresslevel=9, mtime=0)
        meta[name] = {
            "source": path.name,
            "rawBytes": len(raw),
            "gzipBytes": len(packed),
            "sha256": hashlib.sha256(raw).hexdigest(),
        }
        chunks.append(f"export const {name} = `\n{wrap_b64(packed)}\n`" + ".replace(/\\s/g, '');")

    header = "// Bu dosya varlik_uret.py ile üretildi; doğrudan düzenlemeyin.\n"
    header += "// MediaPipe Tasks Vision ve hand_landmarker modeli gzip+base64 olarak gömülüdür.\n"
    content = header + "\n\n".join(chunks) + "\n\nexport const ASSET_INFO = " + json.dumps(meta, indent=2, ensure_ascii=False) + ";\n"
    OUT.write_text(content, encoding="utf-8")
    print(f"{OUT.name}: {OUT.stat().st_size} bayt")
    print(json.dumps(meta, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
