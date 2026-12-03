#!/usr/bin/env python3
"""
check-parity.py — Paridad entre los dos cargadores de la fuente de verdad.

    node scripts/build-skill.js --write   # emite dist/skill/tokens.flat.json
    python3 scripts/check-parity.py

El sistema tiene DOS resolutores de `03_tokens/tokens.json`: `lib/tokens.js`
(Node: docx, pptx, skill, specimen) y `lib/tokens.py` (Python: xlsx, QA). Son
espejos a mano, así que pueden derivar en silencio — y desde que la escala
tipográfica web se DERIVA por fórmula, una diferencia de redondeo entre los dos
lenguajes produciría tamaños distintos según quién genere la pieza.

Este script compara clave por clave el mapa plano ya resuelto que emite Node
(`dist/skill/tokens.flat.json`) contra el que produce Python, y falla si alguno
tiene una clave de más, de menos o con otro valor.
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts", "lib"))
import tokens as T  # noqa: E402

NODE_OUT = os.path.join(ROOT, "dist", "skill", "tokens.flat.json")


def py_flat():
    """Mapa plano resuelto por lib/tokens.py, con la misma forma que el de Node."""
    out = {}

    def deep(v):
        v = T._resolve(v)
        if isinstance(v, dict):
            return {k: deep(x) for k, x in v.items()}
        if isinstance(v, list):
            return [deep(x) for x in v]
        return v

    for k in T._leaves:
        out[k] = deep(T._leaves[k])
    # escala web derivada (no vive en tokens.json; Node la añade igual)
    for role, px in T.WEB_PX.items():
        out["font.size.web.%s" % role] = {"value": px, "unit": "px"}
    return out


def main():
    if not os.path.exists(NODE_OUT):
        print("[FAIL] falta %s — corre antes: node scripts/build-skill.js --write"
              % os.path.relpath(NODE_OUT, ROOT))
        return 1
    with open(NODE_OUT, encoding="utf-8") as f:
        js = json.load(f)
    py = py_flat()

    issues = []
    for k in sorted(set(js) | set(py)):
        if k not in py:
            issues.append("`%s` existe en lib/tokens.js y no en lib/tokens.py" % k)
        elif k not in js:
            issues.append("`%s` existe en lib/tokens.py y no en lib/tokens.js" % k)
        elif json.dumps(js[k], sort_keys=True) != json.dumps(py[k], sort_keys=True):
            issues.append("`%s`: js=%s py=%s" % (k, json.dumps(js[k], ensure_ascii=False),
                                                 json.dumps(py[k], ensure_ascii=False)))

    print("\n=== check-parity — lib/tokens.js vs lib/tokens.py ===")
    print("claves comparadas: %d" % len(set(js) | set(py)))
    if issues:
        for i in issues:
            print("    x " + i)
        print("=== fin: LOS DOS CARGADORES DERIVARON ===\n")
        return 1
    print("    OK los dos cargadores resuelven exactamente lo mismo")
    print("=== fin ===\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
