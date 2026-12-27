"""Funções puras de parsing e seleção de dados públicos do Instagram."""

from __future__ import annotations

import re
from urllib.parse import urlparse

from .identidade_cores import contraste_wcag

PADRAO_HANDLE = re.compile(r"^[A-Za-z0-9._]{1,30}$")
SEGMENTOS_RESERVADOS = frozenset(
    {"about", "accounts", "developer", "explore", "legal", "login", "p", "reel", "reels", "stories", "tv"}
)
PADRAO_METRICAS = re.compile(
    r"(?P<seguidores>[\d.,]+\s*[KkMm]?)\s*(?:seguidores?|followers?)\b"
    r".*?(?P<posts>[\d.,]+\s*[KkMm]?)\s*(?:publica[çc][õo]es|publicacoes|posts?)\b",
    re.IGNORECASE | re.DOTALL,
)
PADRAO_SEGUINDO = re.compile(
    r"(?:seguindo|following)[,\s]+(?P<seguindo>\d[\d.,]*)"
    r"|(?P<seguindo_antes>\d[\d.,]*)\s+(?:seguindo|following)",
    re.IGNORECASE,
)
PADRAO_BIO = re.compile(r'(?:no|on) Instagram:\s*"(.*?)"', re.DOTALL | re.IGNORECASE)
PADRAO_AUTOR = re.compile(
    r"(?:Photo|Video)\s+by\s+(.+?)\s+on\s+"
    r"|(?:Foto|V[íi]deo|Video)\s+de\s+(.+?)(?:\s+no\s+Instagram|\s+on\s+|\s+em\s+|$)",
    re.IGNORECASE,
)


def normalizar_handle(entrada: str) -> str:
    valor = entrada.strip()
    if "instagram.com/" in valor:
        partes = [p for p in urlparse(valor if "://" in valor else f"https://{valor}").path.split("/") if p]
        if len(partes) != 1 or partes[0].lower() in SEGMENTOS_RESERVADOS:
            raise ValueError(f"URL não é de perfil de Instagram: {entrada!r}")
        valor = partes[0]
    valor = valor.lstrip("@").strip("/")
    if not PADRAO_HANDLE.match(valor):
        raise ValueError(f"Handle de Instagram inválido: {entrada!r}")
    return valor


def slug_de_handle(handle: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", handle.lower()).strip("-")


def nome_exibicao(og_title: str, handle: str) -> str:
    titulo = og_title.split("(@")[0].split(" • ")[0].strip()
    return titulo or handle


def extrair_metricas(descricao: str) -> dict[str, str]:
    metricas = PADRAO_METRICAS.search(descricao)
    if not metricas:
        return {"seguidores": "", "seguindo": "", "posts": ""}
    seguindo = PADRAO_SEGUINDO.search(descricao)
    return {
        "seguidores": metricas.group("seguidores").strip(" ,."),
        "seguindo": (seguindo.group("seguindo") or seguindo.group("seguindo_antes") or "").strip(" ,.")
        if seguindo
        else "",
        "posts": metricas.group("posts").strip(" ,."),
    }


def extrair_bio(descricao_meta: str) -> str:
    bio = PADRAO_BIO.search(descricao_meta)
    return bio.group(1).strip() if bio else ""


def _chave_unica(src: str) -> str:
    caminho = urlparse(src).path
    return caminho.rsplit("/", 1)[-1]


def _autor_do_alt(alt: str) -> str:
    autor = PADRAO_AUTOR.search(alt)
    return next((g.strip() for g in autor.groups() if g), "") if autor else ""


def selecionar_posts(imgs: list[dict], nome: str, limite: int = 7) -> list[dict]:
    """Prioriza capas publicadas pelo próprio perfil; descarta avatares e destaques 150px."""
    candidatos = [
        img
        for img in imgs
        if max(img.get("w", 0), img.get("h", 0)) >= 300
        and img.get("src", "").startswith("https://")
    ]
    vistos: set[str] = set()
    unicos: list[dict] = []
    for img in candidatos:
        chave = _chave_unica(img["src"])
        if chave in vistos:
            continue
        vistos.add(chave)
        autor = _autor_do_alt(img.get("alt", ""))
        unicos.append(
            {
                "src": img["src"],
                "alt": img.get("alt", ""),
                "largura": img.get("w", 0),
                "altura": img.get("h", 0),
                "autor": autor,
                "proprio": nome.casefold() in autor.casefold() if autor else False,
            }
        )
    proprios = [p for p in unicos if p["proprio"]]
    demais = [p for p in unicos if not p["proprio"]]
    return (proprios + demais)[:limite]


def formatar_relatorio(dados: dict) -> str:
    identidade = dados["perfil"]
    metricas = identidade["metricas"]
    linhas = [
        f"Perfil: @{identidade['handle']} ({identidade['nomeExibicao']})",
        f"URL: {identidade['url']}",
        f"Bio: {identidade['bio'] or '(não encontrada)'}",
        f"Métricas: {metricas['seguidores'] or '?'} seguidores, "
        f"{metricas['seguindo'] or '?'} seguindo, {metricas['posts'] or '?'} posts",
        f"Assets: {len(dados['assets'])} arquivo(s) em {dados['caminhoAssets']}",
        f"Paleta medida (logo): {', '.join(c['hex'] for c in dados['paletaLogo'][:5])}",
        "Tokens:",
    ]
    for nome, info in dados["tokens"].items():
        linhas.append(f"  {nome}: {info['css']}")
    fundo = dados["tokens"]["--marca-fundo"]["hex"]
    primaria = dados["tokens"]["--marca-primaria"]["hex"]
    if fundo and primaria:
        linhas.append(f"Contraste primária/fundo: {contraste_wcag(fundo, primaria):.2f}:1")
    for aviso in dados.get("avisos", []):
        linhas.append(f"AVISO: {aviso}")
    return "\n".join(linhas)
