"""Funções puras para medir paleta real de imagens e derivar tokens OKLCH."""

from __future__ import annotations

import math
from typing import Iterable

from PIL import Image

DISTANCIA_DUPLICADO = 30
MINIMO_AREA = 0.005


def hex_para_rgb(hex_cor: str) -> tuple[int, int, int]:
    valor = hex_cor.lstrip("#")
    if len(valor) != 6:
        raise ValueError(f"Hex inválido: {hex_cor}")
    return tuple(int(valor[i : i + 2], 16) for i in (0, 2, 4))


def rgb_para_hex(rgb: tuple[int, int, int]) -> str:
    return "#{:02x}{:02x}{:02x}".format(*rgb)


def _linearizar(canal: int) -> float:
    valor = canal / 255
    return valor / 12.92 if valor <= 0.04045 else ((valor + 0.055) / 1.055) ** 2.4


def hex_para_oklch(hex_cor: str) -> tuple[float, float, float]:
    r, g, b = ( _linearizar(c) for c in hex_para_rgb(hex_cor) )
    l = math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    m = math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    s = math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    luz = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    b_ok = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return (luz, math.hypot(a, b_ok), math.degrees(math.atan2(b_ok, a)) % 360)


def formatar_oklch(luz: float, croma: float, matiz: float) -> str:
    return f"oklch({luz:.4f} {croma:.4f} {matiz:.1f})"


def luminancia_relativa(hex_cor: str) -> float:
    r, g, b = (_linearizar(c) for c in hex_para_rgb(hex_cor))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contraste_wcag(primeiro: str, segundo: str) -> float:
    a, b = sorted((luminancia_relativa(primeiro), luminancia_relativa(segundo)))
    return (b + 0.05) / (a + 0.05)


def _distancia_rgb(um: tuple[int, int, int], dois: tuple[int, int, int]) -> float:
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(um, dois)))


def _agrupar_proximos(entradas: list[tuple[tuple[int, int, int], float]]) -> list[dict]:
    grupos: list[dict] = []
    for rgb, area in sorted(entradas, key=lambda item: item[1], reverse=True):
        proximo = next(
            (g for g in grupos if _distancia_rgb(rgb, g["rgb"]) < DISTANCIA_DUPLICADO),
            None,
        )
        if proximo is None:
            grupos.append({"rgb": rgb, "area": area})
            continue
        total = proximo["area"] + area
        proximo["rgb"] = tuple(
            round((proximo["rgb"][i] * proximo["area"] + rgb[i] * area) / total)
            for i in range(3)
        )
        proximo["area"] = total
    return grupos


def cores_dominantes(caminho: str, limite: int = 8) -> list[dict]:
    with Image.open(caminho) as imagem:
        rgb = imagem.convert("RGB")
        amostra = rgb.resize((min(160, rgb.width), min(160, rgb.height)))
        quantizada = amostra.quantize(colors=12, method=Image.Quantize.MEDIANCUT)
        paleta = quantizada.getpalette() or []
        entradas = [
            (tuple(paleta[i * 3 : i * 3 + 3]), contagem)
            for contagem, i in (quantizada.getcolors() or [])
            if len(paleta) >= i * 3 + 3
        ]
    total = sum(contagem for _, contagem in entradas)
    if total == 0:
        return []
    grupos = _agrupar_proximos([(rgb_cor, contagem / total) for rgb_cor, contagem in entradas])
    return [
        _descrever_cor(rgb_para_hex(g["rgb"]), g["area"])
        for g in grupos[:limite]
        if g["area"] >= MINIMO_AREA
    ]


def _descrever_cor(hex_cor: str, area: float) -> dict:
    luz, croma, matiz = hex_para_oklch(hex_cor)
    return {
        "hex": hex_cor,
        "area": round(area, 4),
        "oklch": [round(luz, 4), round(croma, 4), round(matiz, 1)],
        "css": formatar_oklch(luz, croma, matiz),
    }


def mesclar_paletas(paletas: list[list[dict]]) -> list[dict]:
    """Combina paletas de várias imagens com peso igual por imagem."""
    if not paletas:
        return []
    peso = 1 / len(paletas)
    entradas = [(hex_para_rgb(c["hex"]), c["area"] * peso) for p in paletas for c in p]
    grupos = _agrupar_proximos(entradas)
    return [
        _descrever_cor(rgb_para_hex(g["rgb"]), g["area"])
        for g in sorted(grupos, key=lambda item: item["area"], reverse=True)
    ]


def _distancia_matiz(um: float, dois: float) -> float:
    return min(abs(um - dois), 360 - abs(um - dois))


def _escolher(cores: Iterable[dict], predicado) -> dict | None:
    return next((c for c in cores if predicado(c)), None)


def derivar_tokens(cores: list[dict]) -> dict[str, dict[str, str]]:
    """Mapeia cores medidas em tokens semânticos; exige revisão de contraste."""
    if not cores:
        raise ValueError("Nenhuma cor dominante para derivar tokens")
    primaria = _escolher(
        cores, lambda c: c["area"] >= 0.02 and 0.15 <= c["oklch"][0] <= 0.65 and c["oklch"][1] >= 0.06
    ) or cores[0]
    profunda = _escolher(cores, lambda c: c["oklch"][0] < 0.30 and c["hex"] != primaria["hex"])
    fundo = _escolher(cores, lambda c: c["oklch"][0] >= 0.85) or max(
        cores, key=lambda c: c["oklch"][0]
    )
    acento = _escolher(
        cores,
        lambda c: c["hex"] not in {primaria["hex"], fundo["hex"]}
        and c["oklch"][1] >= 0.06
        and (
            _distancia_matiz(c["oklch"][2], primaria["oklch"][2]) >= 20
            or abs(c["oklch"][0] - primaria["oklch"][0]) >= 0.18
        ),
    )
    suave = _escolher(
        cores, lambda c: c["oklch"][0] >= 0.65 and c["oklch"][1] >= 0.06 and c["hex"] != fundo["hex"]
    )
    luz_p, _, matiz_p = primaria["oklch"]
    _, _, matiz_f = fundo["oklch"]
    profundidade = profunda["css"] if profunda else formatar_oklch(max(0.12, luz_p - 0.13), primaria["oklch"][1], matiz_p)
    texto = formatar_oklch(0.27, min(primaria["oklch"][1], 0.03), matiz_p)
    borda = formatar_oklch(0.87, min(fundo["oklch"][1] + 0.005, 0.025), matiz_f)
    return {
        "--marca-primaria": {"css": primaria["css"], "hex": primaria["hex"], "origem": "cor dominante cromática"},
        "--marca-profunda": {
            "css": profundidade,
            "hex": profunda["hex"] if profunda else "",
            "origem": "cor escura medida ou derivada",
        },
        "--marca-fundo": {"css": fundo["css"], "hex": fundo["hex"], "origem": "cor clara dominante"},
        "--marca-acento": {
            "css": (acento or primaria)["css"],
            "hex": (acento or primaria)["hex"],
            "origem": "segundo tom cromático",
        },
        "--marca-acento-suave": {
            "css": (suave or fundo)["css"],
            "hex": (suave or fundo)["hex"],
            "origem": "tom claro cromático",
        },
        "--marca-texto": {"css": texto, "hex": "", "origem": "neutro derivado do matiz da marca"},
        "--marca-borda": {"css": borda, "hex": "", "origem": "neutro derivado do matiz do fundo"},
        "--marca-whatsapp": {
            "css": "oklch(0.5192 0.113 160.3)",
            "hex": "",
            "origem": "verde de conversão (constante, não vem da marca)",
        },
    }


def formatar_tokens_css(tokens: dict[str, dict[str, str]], handle: str) -> str:
    linhas = [
        f"/* Tokens derivados da identidade real de @{handle} — validar contraste WCAG AA antes de usar */",
        "/* Copiar para a classe .root do CSS Module do cliente (não usar :root global) */",
        ".root {",
    ]
    for nome, info in tokens.items():
        linhas.append(f"  {nome}: {info['css']}; /* {info['origem']} */")
    linhas.append("}")
    return "\n".join(linhas) + "\n"
