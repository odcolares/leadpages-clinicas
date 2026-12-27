"""Testes unitários das funções puras do pipeline de identidade."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

RAIZ_SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ_SCRIPTS))

from identidade_instagram import baixar_imagem  # noqa: E402
from lib.identidade_cores import contraste_wcag, hex_para_oklch  # noqa: E402
from lib.identidade_dados import (  # noqa: E402
    extrair_bio,
    extrair_metricas,
    normalizar_handle,
    selecionar_posts,
)


class TestParsing(unittest.TestCase):
    def test_metricas_pt_br(self) -> None:
        texto = "57K seguidores, seguindo 4,070, 8,838 posts — Veja as fotos"
        self.assertEqual(
            extrair_metricas(texto),
            {"seguidores": "57K", "seguindo": "4,070", "posts": "8,838"},
        )

    def test_metricas_pt_br_publicacoes(self) -> None:
        texto = "1,2K seguidores, 88 seguindo, 540 publicações — Perfil"
        self.assertEqual(
            extrair_metricas(texto),
            {"seguidores": "1,2K", "seguindo": "88", "posts": "540"},
        )

    def test_metricas_ingles(self) -> None:
        texto = "12.4K Followers, 310 Following, 1,2K Posts — See photos"
        self.assertEqual(extrair_metricas(texto)["seguidores"], "12.4K")
        self.assertEqual(extrair_metricas(texto)["posts"], "1,2K")

    def test_bio_nao_gulosa(self) -> None:
        texto = '57K seguidores... no Instagram: "Conforto e segurança!" "extra"'
        self.assertEqual(extrair_bio(texto), "Conforto e segurança!")

    def test_handle_url_e_reservados(self) -> None:
        self.assertEqual(normalizar_handle("https://www.instagram.com/semprebellaam/"), "semprebellaam")
        for invalida in ("https://www.instagram.com/stories/semprebellaam/", "https://www.instagram.com/p/ABC/"):
            with self.assertRaises(ValueError):
                normalizar_handle(invalida)

    def test_autor_pt_br_prioriza_proprio(self) -> None:
        imgs = [
            {"alt": "Foto de Cliente on December 1, 2026", "src": "https://cdn/b.jpg", "w": 360, "h": 640},
            {"alt": "Foto de Sempre Bella - Manaus no Instagram", "src": "https://cdn/a.jpg", "w": 360, "h": 640},
        ]
        selecionados = selecionar_posts(imgs, "Sempre Bella - Manaus")
        self.assertTrue(selecionados[0]["proprio"])
        self.assertEqual(selecionados[0]["autor"], "Sempre Bella - Manaus")
        self.assertFalse(selecionados[1]["proprio"])


class TestSegurancaECores(unittest.TestCase):
    def test_baixar_imagem_rejeita_scheme_nao_https(self) -> None:
        with self.assertRaises(ValueError):
            baixar_imagem("file:///C:/Windows/win.ini", Path("nao-deve-existir.jpg"))

    def test_oklch_e_contraste(self) -> None:
        luz, croma, matiz = hex_para_oklch("#700000")
        self.assertAlmostEqual(luz, 0.3423, places=3)
        self.assertAlmostEqual(croma, 0.1405, places=3)
        self.assertAlmostEqual(matiz, 29.2, places=1)
        self.assertGreater(contraste_wcag("#700000", "#f5f3e6"), 7.0)


if __name__ == "__main__":
    unittest.main()
