"""Coleta a identidade visual pública de um perfil do Instagram para uma demo de leadpage.

Uso: npm run identidade -- @handle [--slug nome-do-cliente] [--max-posts 7]
Requer agent-browser e Pillow. Não inventa dados nem publica nada: gera assets locais,
metadados e tokens para revisão humana antes da montagem da página.
"""

from __future__ import annotations

import argparse
import base64
import html
import io
import json
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
import urllib.error
from datetime import datetime, timezone
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))

from lib.identidade_cores import (  # noqa: E402
    contraste_wcag,
    cores_dominantes,
    derivar_tokens,
    formatar_tokens_css,
    mesclar_paletas,
)
from lib.identidade_dados import (  # noqa: E402
    extrair_bio,
    extrair_metricas,
    formatar_relatorio,
    nome_exibicao,
    normalizar_handle,
    selecionar_posts,
    slug_de_handle,
)

RAIZ = Path(__file__).resolve().parents[1]
AGENT_BROWSER = shutil.which("agent-browser") or "agent-browser"
MAX_BYTES_IMAGEM = 8 * 1024 * 1024
MAX_POSTS = 12
MAX_DESTAQUES = 8
TIMEOUT_COMANDO = 90
HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Referer": "https://www.instagram.com/",
}
JS_COLETA = r"""
(() => {
  const meta = (prop) => document.querySelector(`meta[property="${prop}"]`)?.content || '';
  const named = (name) => document.querySelector(`meta[name="${name}"]`)?.content || '';
  const imgs = [...document.querySelectorAll('img')].map((i, idx) => ({
    idx, alt: i.alt || '', src: i.currentSrc || i.src || '',
    w: i.naturalWidth, h: i.naturalHeight
  }));
  const destaques = [...document.querySelectorAll('a[href*="/stories/highlights/"]')].map((a) => {
    const img = a.querySelector('img');
    const spans = [...a.querySelectorAll('span')].map(s => (s.textContent || '').trim()).filter(Boolean);
    const titulo = (spans[0] || img?.alt || '').replace(/^[\s|•·]+/, '').trim();
    return {
      titulo,
      url: a.href || '',
      cover: img?.currentSrc || img?.src || '',
      alt: (img?.alt || titulo || '').replace(/^[\s|•·]+/, '').trim()
    };
  }).filter(d => d.url && d.cover);
  return JSON.stringify({
    title: document.title,
    ogImage: meta('og:image'),
    ogDescription: meta('og:description'),
    metaDescription: named('description'),
    imgs,
    destaques
  });
})()
"""


def rodar_comando(args: list[str]) -> str:
    try:
        resultado = subprocess.run(
            args,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=TIMEOUT_COMANDO,
        )
    except subprocess.TimeoutExpired as erro:
        raise RuntimeError(f"Tempo esgotado ({TIMEOUT_COMANDO}s) ao executar {' '.join(args[:3])}") from erro
    if resultado.returncode != 0:
        raise RuntimeError(f"Falha ao executar {' '.join(args[:3])}: {resultado.stderr.strip()}")
    return resultado.stdout.strip()


def coletar_pagina(sessao: str, url: str) -> dict:
    rodar_comando([AGENT_BROWSER, "--session", sessao, "open", url])
    codigo = base64.b64encode(JS_COLETA.encode("utf-8")).decode("ascii")
    bruto = rodar_comando([AGENT_BROWSER, "--session", sessao, "eval", "-b", codigo])
    dados = json.loads(bruto)
    return json.loads(dados) if isinstance(dados, str) else dados


def baixar_imagem(url: str, destino: Path) -> int:
    endereco = html.unescape(url)
    if urllib.parse.urlsplit(endereco).scheme != "https":
        raise ValueError(f"URL de imagem não permitida (somente https): {endereco!r}")
    requisicao = urllib.request.Request(endereco, headers=HEADERS)
    with urllib.request.urlopen(requisicao, timeout=30) as resposta:
        tipo = resposta.headers.get("Content-Type", "")
        if not tipo.lower().startswith("image/"):
            raise ValueError(f"Conteúdo não é imagem ({tipo or 'sem Content-Type'})")
        conteudo = resposta.read(MAX_BYTES_IMAGEM + 1)
    if len(conteudo) > MAX_BYTES_IMAGEM:
        raise ValueError(f"Imagem excede {MAX_BYTES_IMAGEM // (1024 * 1024)} MB")
    with Image.open(io.BytesIO(conteudo)) as imagem:
        imagem.verify()
    destino.write_bytes(conteudo)
    return len(conteudo)


def caminho_relativo(caminho: Path, base: Path | None = None) -> str:
    try:
        return str(caminho.relative_to(base or RAIZ)).replace("\\", "/")
    except ValueError:
        return caminho.name


def avisos_de_contraste(tokens: dict[str, dict[str, str]]) -> list[str]:
    fundo = tokens["--marca-fundo"]["hex"]
    avisos: list[str] = []
    for nome in ("--marca-primaria", "--marca-acento"):
        hex_cor = tokens[nome]["hex"]
        if not hex_cor:
            continue
        razao = contraste_wcag(fundo, hex_cor)
        if razao < 4.5:
            avisos.append(
                f"Contraste {nome} sobre fundo = {razao:.2f}:1 (< 4,5:1); "
                "use apenas em decoração ou escureça o tom antes de aplicar em texto."
            )
    return avisos


def caminhos_de_saida(args: argparse.Namespace, raiz: Path) -> tuple[Path, Path, Path]:
    slug = args.slug or slug_de_handle(normalizar_handle(args.handle))
    if args.diretorio:
        dados = Path(args.diretorio)
        return dados, dados / "assets", dados
    if args.projeto:
        projeto = Path(args.projeto)
        return projeto / "docs" / "identidade", projeto / "public" / "images" / slug, projeto
    return raiz / "src" / "app" / "clientes" / slug, raiz / "public" / "images" / slug, raiz


def coletar_identidade(args: argparse.Namespace) -> dict:
    handle = normalizar_handle(args.handle)
    sessao = f"identidade-{slug_de_handle(handle)}"
    url = f"https://www.instagram.com/{handle}/?hl=pt-br"
    pasta_dados, pasta_assets, base_relativa = caminhos_de_saida(args, RAIZ)
    pasta_assets.mkdir(parents=True, exist_ok=True)
    pasta_dados.mkdir(parents=True, exist_ok=True)

    try:
        pagina = coletar_pagina(sessao, url)
    finally:
        try:
            rodar_comando([AGENT_BROWSER, "--session", sessao, "close"])
        except RuntimeError:
            pass

    if not pagina.get("ogImage"):
        raise RuntimeError(f"Perfil @{handle} sem og:image pública (perfil privado ou bloqueado?)")

    nome = nome_exibicao(pagina.get("title", ""), handle)
    posts = selecionar_posts(pagina.get("imgs", []), nome, args.max_posts)
    assets: list[dict] = []

    logo_destino = pasta_assets / "logo.jpg"
    baixar_imagem(pagina["ogImage"], logo_destino)
    with Image.open(logo_destino) as imagem_logo:
        largura_logo, altura_logo = imagem_logo.size
    assets.append({"arquivo": caminho_relativo(logo_destino, base_relativa), "tipo": "logo"})

    posts_registrados: list[dict] = []
    paleta_posts: list[list[dict]] = []
    for indice, post in enumerate(posts, start=1):
        destino = pasta_assets / f"post-{indice:02d}.jpg"
        baixar_imagem(post["src"], destino)
        registro = {chave: valor for chave, valor in post.items() if chave != "src"}
        registro["arquivo"] = f"post-{indice:02d}.jpg"
        posts_registrados.append(registro)
        assets.append({"arquivo": caminho_relativo(destino, base_relativa), "tipo": "post"})
        if indice <= 3:
            paleta_posts.append(cores_dominantes(str(destino)))

    destaques_registrados: list[dict] = []
    destaques_brutos = pagina.get("destaques") or []
    for indice, destaque in enumerate(destaques_brutos[:MAX_DESTAQUES], start=1):
        cover = destaque.get("cover") or ""
        url_destaque = destaque.get("url") or ""
        if not cover or not url_destaque:
            continue
        destino = pasta_assets / f"destaque-{indice:02d}.jpg"
        try:
            baixar_imagem(cover, destino)
        except (ValueError, OSError, urllib.error.URLError):
            continue
        with Image.open(destino) as imagem_dest:
            largura_dest, altura_dest = imagem_dest.size
        registro = {
            "titulo": (destaque.get("titulo") or f"Destaque {indice}").strip(),
            "url": url_destaque,
            "arquivo": f"destaque-{indice:02d}.jpg",
            "alt": (destaque.get("alt") or destaque.get("titulo") or f"Destaque {indice}").strip(),
            "largura": largura_dest,
            "altura": altura_dest,
        }
        destaques_registrados.append(registro)
        assets.append({"arquivo": caminho_relativo(destino, base_relativa), "tipo": "destaque"})

    paleta_logo = cores_dominantes(str(logo_destino))
    paleta = mesclar_paletas([paleta_logo] + paleta_posts)
    tokens = derivar_tokens(paleta)
    avisos = avisos_de_contraste(tokens)

    dados = {
        "coletadoEm": datetime.now(timezone.utc).isoformat(),
        "fonte": url,
        "perfil": {
            "handle": handle,
            "nomeExibicao": nome,
            "url": f"https://www.instagram.com/{handle}",
            "bio": extrair_bio(pagina.get("metaDescription", "")),
            "metricas": extrair_metricas(pagina.get("ogDescription", "")),
        },
        "caminhoAssets": caminho_relativo(pasta_assets, base_relativa),
        "assets": assets,
        "logo": {"arquivo": "logo.jpg", "largura": largura_logo, "altura": altura_logo},
        "posts": posts_registrados,
        "destaques": destaques_registrados,
        "paletaLogo": paleta_logo,
        "paletaPosts": paleta_posts,
        "paletaCombinada": paleta,
        "tokens": tokens,
        "avisos": avisos,
        "nota": "Dados públicos para revisão humana. Não inventar preços, depoimentos nem serviços.",
    }
    (pasta_dados / "identidade.json").write_text(
        json.dumps(dados, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (pasta_dados / "identidade.tokens.css").write_text(
        formatar_tokens_css(tokens, handle), encoding="utf-8"
    )
    return dados


def main() -> int:
    reconfigurar = getattr(sys.stdout, "reconfigure", None)
    if reconfigurar:
        reconfigurar(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("handle", help="@handle ou URL pública do perfil")
    parser.add_argument("--slug", help="slug do cliente (padrão: derivado do handle)")
    destino = parser.add_mutually_exclusive_group()
    destino.add_argument("--diretorio", help="pasta de saída alternativa (útil para testes)")
    destino.add_argument("--projeto", help="raiz de um projeto standalone de cliente")
    parser.add_argument("--max-posts", type=int, default=7, help=f"máximo de posts (1..{MAX_POSTS}, padrão: 7)")
    args = parser.parse_args()
    if not 1 <= args.max_posts <= MAX_POSTS:
        parser.error(f"--max-posts deve estar entre 1 e {MAX_POSTS}")
    try:
        dados = coletar_identidade(args)
    except (RuntimeError, ValueError, OSError) as erro:
        print(f"ERRO: {erro}", file=sys.stderr)
        return 1
    print(formatar_relatorio(dados))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
