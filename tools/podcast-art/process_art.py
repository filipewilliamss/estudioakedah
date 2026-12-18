"""
Prepara as ilustrações regeradas do Akedah Podcast para o site.

Entrada:  art-source/podcast/<nome>.png  (PNG transparente do ChatGPT, ou
          fundo chapado verde #00FF00 do Nano Banana; jpg/webp também servem)
Saída:    public/akedah/art/<nome>.webp  (recorte limpo, sem esfumado)

Para cada imagem:
  1. Usa a transparência que vier no arquivo; se não houver, detecta a cor
     chapada do fundo pelas bordas e remove só o fundo conectado às bordas
     (e buracos grandes da mesma cor, como o vão entre braço e corpo).
  2. A borda é só o anti-alias natural do traço (1 px), nunca um degradê.
  3. Tira o "vazamento" de verde das bordas (despill).
  4. Remove sujeirinhas soltas, apara a imagem e salva em WebP.

Uso (na raiz do projeto, com Python 3 + pillow + numpy + opencv-python):
    python tools/podcast-art/process_art.py            # processa tudo o que achar
    python tools/podcast-art/process_art.py hosts-hero # só um arquivo
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = Path(os.environ.get("AK_ART_SRC", ROOT / "art-source" / "podcast"))
OUT = Path(os.environ.get("AK_ART_OUT", ROOT / "public" / "akedah" / "art"))

# name -> (max long side in px, keep background?)
ASSETS = {
    "hosts-hero": (1800, False),
    "hosts-words": (1800, False),
    "backstage": (1600, False),
    "hosts-sponsors": (1800, False),
    "hosts-contact": (1800, False),
    "hosts-tchau": (1500, False),
    "dois-quadros": (1700, False),
    "estudio-set": (1900, False),
    "guest-avatar": (640, False),
    "tv-poster": (1400, True),
}


# Drawings shown on the brown sheets: their rim gets the outline's colour.
DARK_GROUND = {"dois-quadros"}


def find_source(name: str) -> Path | None:
    for ext in (".png", ".webp", ".jpg", ".jpeg"):
        p = SRC / f"{name}{ext}"
        if p.exists():
            return p
    return None


def matte_from_flat_background(rgb: np.ndarray) -> np.ndarray:
    """Alpha (0..1) for an image drawn on one flat background colour."""
    h, w = rgb.shape[:2]
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(np.float32)
    bg = np.median(border, axis=0)
    if bg[1] > bg[0] + 60 and bg[1] > bg[2] + 60:
        # Green screen: green-difference keyer. The warm palette never has
        # green above red, so alpha follows how much green dominates a pixel.
        # Where green does not dominate (browns, oranges, skin, black, grey)
        # the pixel is fully opaque: dark outlines and black screens stay solid.
        f = rgb.astype(np.float32)
        diff = f[..., 1] - np.maximum(f[..., 0], f[..., 2])
        full = bg[1] - max(bg[0], bg[2])
        alpha = np.clip(1 - diff / full, 0, 1)
        alpha = np.where(diff <= 0, 1.0, alpha)
        alpha = np.where(alpha > 0.97, 1.0, np.where(alpha < 0.04, 0.0, alpha))
        return alpha.astype(np.float32), bg
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
    bg_lab = cv2.cvtColor(bg.reshape(1, 1, 3).astype(np.uint8), cv2.COLOR_RGB2LAB).astype(np.float32)[0, 0]
    dist = np.sqrt(((lab - bg_lab) ** 2).sum(-1))

    # Pixels clearly belonging to the background, connected to the edges.
    near = (dist < 18).astype(np.uint8)
    n, labels, stats, _ = cv2.connectedComponentsWithStats(near, 8)
    bg_mask = np.zeros((h, w), bool)
    for i in range(1, n):
        x, y, ww, hh, area = stats[i]
        touches = x == 0 or y == 0 or x + ww >= w or y + hh >= h
        if touches or area > 0.002 * h * w:  # also big enclosed gaps
            bg_mask |= labels == i

    # Anti-aliased ramp only in a 2 px band around the subject: no feathering.
    band = cv2.dilate(bg_mask.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & ~bg_mask
    alpha = np.where(bg_mask, 0.0, 1.0)
    ramp = np.clip((dist - 12) / 40.0, 0, 1)
    alpha[band] = np.maximum(ramp[band], 0)
    return alpha.astype(np.float32), bg


def despill(rgb: np.ndarray, alpha: np.ndarray, bg: np.ndarray) -> np.ndarray:
    """Remove the background colour bleeding into anti-aliased edge pixels."""
    out = rgb.astype(np.float32)
    edge = (alpha > 0) & (alpha < 1)
    # Un-mix the background colour from the anti-aliased edge pixels.
    a = np.clip(alpha[..., None], 0.08, 1)
    unmixed = np.clip((out - (1 - a) * bg[None, None, :]) / a, 0, 255)
    out = np.where(edge[..., None], unmixed, out)
    if bg[1] > bg[0] + 60 and bg[1] > bg[2] + 60:  # green screen: kill any green cast left
        near_edge = cv2.dilate(edge.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
        g = out[..., 1]
        limit = np.maximum(out[..., 0], out[..., 2])
        out[..., 1] = np.where(near_edge | (g > limit + 25), np.minimum(g, limit), g)
    return out.clip(0, 255).astype(np.uint8)


OUTLINE = (62, 28, 16)  # the drawings' outline, and the brown of the pages


def solid_edge(rgb: np.ndarray, alpha: np.ndarray, width: float = 3.0) -> np.ndarray:
    """Paint the outermost pixels in the outline's own brown.

    On a brown page the outline blends in, and what the green screen left on
    its rim shows as a thin olive line. Every drawing is outlined, so the rim
    (the half-transparent pixels and the first `width` px) is outline anyway.
    """
    inside = (alpha >= 0.5).astype(np.uint8)
    depth = cv2.distanceTransform(inside, cv2.DIST_L2, 5)
    rim = (alpha > 0) & (depth <= width)
    out = rgb.copy()
    out[rim] = OUTLINE
    # slivers of green screen caught inside small gaps (a scissor's handle)
    r, g, b = (rgb[..., i].astype(int) for i in range(3))
    out[(alpha > 0) & (g > np.maximum(r, b) + 6)] = OUTLINE
    return out


def clean_alpha(alpha: np.ndarray) -> np.ndarray:
    """Tidy an alpha that came with the file (AI background removal).

    The subject usually arrives at 98-99% opacity (the page would show through)
    and is surrounded by faint 'dust' left from the removed background.
    """
    alpha = np.where(alpha >= 0.92, 1.0, alpha)
    return np.where(alpha < 0.08, 0.0, alpha)


def drop_specks(alpha: np.ndarray) -> np.ndarray:
    solid = (alpha > 0.5).astype(np.uint8)
    n, labels, stats, _ = cv2.connectedComponentsWithStats(solid, 8)
    if n <= 1:
        return alpha
    keep = np.zeros_like(solid, bool)
    biggest = stats[1:, 4].max()
    for i in range(1, n):
        # small but real pieces (sparkles, floating bubbles) stay; dust goes
        if stats[i][4] >= max(250, biggest * 0.0004):
            keep |= labels == i
    keep = cv2.dilate(keep.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    return np.where(keep, alpha, 0)


def process(name: str) -> None:
    src = find_source(name)
    if src is None:
        print(f"-  {name}: nenhum arquivo em {SRC}")
        return
    max_side, keep_bg = ASSETS[name]
    im = Image.open(src)
    if keep_bg:
        im = im.convert("RGB")
    else:
        rgba = np.array(im.convert("RGBA"))
        rgb, a = rgba[..., :3], rgba[..., 3].astype(np.float32) / 255
        if (a < 0.5).mean() > 0.02:  # real transparency came with the file
            alpha, bg = clean_alpha(a), None
        else:
            alpha, bg = matte_from_flat_background(rgb)
            rgb = despill(rgb, alpha, bg)
            if name in DARK_GROUND:
                rgb = solid_edge(rgb, alpha)
        alpha = drop_specks(alpha)
        ys, xs = np.where(alpha > 0.02)
        pad = 4
        y0, y1 = max(0, ys.min() - pad), min(alpha.shape[0], ys.max() + pad + 1)
        x0, x1 = max(0, xs.min() - pad), min(alpha.shape[1], xs.max() + pad + 1)
        out = np.dstack([rgb, (alpha * 255).round().astype(np.uint8)])[y0:y1, x0:x1]
        im = Image.fromarray(out, "RGBA")
    if max(im.size) > max_side:
        scale = max_side / max(im.size)
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"{name}.webp"
    im.save(dest, "WEBP", quality=90, method=6)
    print(f"ok {name}: {im.width}x{im.height}  ->  {dest}  ({dest.stat().st_size // 1024} KB)")
    print(f'   util.ts -> "{name}": [{im.width}, {im.height}, "webp"],')


if __name__ == "__main__":
    names = sys.argv[1:] or list(ASSETS)
    for n in names:
        if n not in ASSETS:
            print(f"?  {n}: nome desconhecido. Use: {', '.join(ASSETS)}")
            continue
        process(n)
