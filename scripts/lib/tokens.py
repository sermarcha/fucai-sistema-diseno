"""
lib/tokens.py — Cargador y resolutor de la fuente de verdad (Python).

Espejo de lib/tokens.js para los generadores Python (xlsx) y el verificador
check_fucai.py. Lee 03_tokens/tokens.json, resuelve las referencias {a.b.c} y
expone los valores de marca para que NINGÚN script Python tenga colores ni
familias quemados.

    import sys, os
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "lib"))
    from tokens import C, FONT, PT, raw

- C: colores en HEX sin '#' (openpyxl), mismas claves que el skill.
- FONT: {"heading": "Space Grotesk", "body": "Calibri"}.
- PT: tamaños tipográficos en puntos (escala Word/PDF).
- WEB: escala de PANTALLA derivada de font.scale — {step, px, rem, lineHeight}.
- raw(path): valor resuelto de cualquier token.
"""
import json, math as _math, os, re

_TOKENS_PATH = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "..", "03_tokens", "tokens.json"))
with open(_TOKENS_PATH, encoding="utf-8") as _f:
    _tokens = json.load(_f)

_leaves = {}
def _walk(node, prefix):
    if isinstance(node, dict):
        if "$value" in node:
            _leaves[".".join(prefix)] = node["$value"]; return
        for k, v in node.items():
            if k.startswith("$"):
                continue
            _walk(v, prefix + [k])
_walk(_tokens, [])

_REF = re.compile(r"^\{([^}]+)\}$")
def _resolve(value, seen=None):
    seen = seen or []
    if isinstance(value, str):
        m = _REF.match(value.strip())
        if m:
            target = m.group(1)
            if target in seen:
                raise ValueError("ciclo de referencia: " + " -> ".join(seen + [target]))
            if target not in _leaves:
                raise KeyError("referencia rota: {%s}" % target)
            return _resolve(_leaves[target], seen + [target])
    return value

def raw(path):
    return _resolve(_leaves[path])

def _hex(path):
    return str(raw(path)).lstrip("#")

C = {
    "primary":     _hex("color.naranja"),
    "arena":       _hex("color.arena"),
    "green":       _hex("color.verde"),
    "black":       _hex("color.negro"),
    "white":       _hex("color.blanco"),
    "grayText":    _hex("color.gris-texto"),
    "grayMedium":  _hex("color.gris-borde"),
    "grayLight":   _hex("color.gris-linea"),
    "lightOrange": _hex("color.durazno"),
    "lightSand":   _hex("color.arena-claro"),
    "lightGreen":  _hex("color.verde-claro"),
}

FONT = {"heading": raw("font.family.heading")[0], "body": raw("font.family.body")[0]}

PT = {k: raw("font.size.%s" % k)["value"] for k in
      ("coverTitle", "h1", "h2", "h3", "body", "caption", "footer")}

def _ramp(name):
    keys = [k for k in _leaves if k.startswith("dataviz.ramp.%s." % name)]
    keys.sort(key=lambda k: int(k.split(".")[-1]))
    return [str(_resolve(_leaves[k])).lstrip("#") for k in keys]

RAMP_ORANGE = _ramp("naranja")   # serie general
RAMP_GREEN = _ramp("verde")      # serie de territorio/naturaleza
RAMP_NEUTRAL = _ramp("neutral")  # ejes/líneas/etiquetas


# --- Escala tipográfica WEB derivada por fórmula (font.scale) ----------------
# Espejo EXACTO de scripts/lib/tokens.js. tokens.json guarda solo base, razón y
# el mapa rol → paso; los tamaños se derivan aquí. Regla de redondeo: entero más
# cercano en px, con la mitad hacia arriba (round() de Python redondea al par,
# que NO es lo que hace Math.round de JS); el rem es px ÷ base.
# La paridad JS ↔ Python la verifica scripts/check-parity.py en CI.
_SCALE_BASE_PX = raw("font.scale.base")["value"]
_SCALE_RATIO = raw("font.scale.ratio")


def scale_px(step):
    return int(_math.floor(_SCALE_BASE_PX * (_SCALE_RATIO ** step) + 0.5))


def scale_rem(step):
    return scale_px(step) / _SCALE_BASE_PX


WEB_STEP, WEB_PX, WEB_REM = {}, {}, {}
for _k in _leaves:
    if not _k.startswith("font.scale.step."):
        continue
    _role = _k[len("font.scale.step."):]
    _step = _resolve(_leaves[_k])
    WEB_STEP[_role] = _step
    WEB_PX[_role] = scale_px(_step)
    WEB_REM[_role] = scale_rem(_step)

# Interlineado web por tramos: < 20 px → body · 20–31 px → heading · ≥ 32 px → display.
_LH = {"body": raw("font.lineHeight.web.body"),
       "heading": raw("font.lineHeight.web.heading"),
       "display": raw("font.lineHeight.web.display")}


def web_line_height(px):
    if px >= 32:
        return _LH["display"]
    if px >= 20:
        return _LH["heading"]
    return _LH["body"]


WEB_LH = {r: web_line_height(px) for r, px in WEB_PX.items()}
WEB = {"step": WEB_STEP, "px": WEB_PX, "rem": WEB_REM, "lineHeight": WEB_LH,
       "basePx": _SCALE_BASE_PX, "ratio": _SCALE_RATIO}


TOKENS_PATH = _TOKENS_PATH
