"""
Prepara a TV ilustrada (gerada no Flow em fundo verde, com a tela em preto
chapado) para o site.

Uso (na raiz do projeto):
    python tools/podcast-art/tv_art.py <tv.jpg> [nome]

Saída: public/akedah/art/<nome>.webp (padrão "tv-retro") e, no terminal, o
retângulo da tela em porcentagens da imagem, que vai para .ak-tv-screen no
podcast.css (left, top, width, height e o raio dos cantos).
"""
from __future__ import annotations

import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from process_art import OUT, despill, drop_specks, matte_from_flat_background  # noqa: E402

MAX_SIDE = 1400


def main(src: str, name: str = "tv-retro") -> None:
    rgb = np.array(Image.open(src).convert("RGB"))
    alpha, bg = matte_from_flat_background(rgb)
    rgb = despill(rgb, alpha, bg)
    alpha = drop_specks(alpha)

    ys, xs = np.where(alpha > 0.02)
    pad = 4
    y0, y1 = max(0, ys.min() - pad), min(alpha.shape[0], ys.max() + pad + 1)
    x0, x1 = max(0, xs.min() - pad), min(alpha.shape[1], xs.max() + pad + 1)
    rgb, alpha = rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1]
    h, w = alpha.shape

    # The screen: the biggest near-black area inside the set.
    dark = ((rgb.max(axis=2) < 40) & (alpha > 0.9)).astype(np.uint8)
    dark = cv2.morphologyEx(dark, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(dark, 8)
    if n <= 1:
        raise SystemExit("Nenhuma tela preta encontrada.")
    i = 1 + int(np.argmax(stats[1:, 4]))
    sx, sy, sw, sh, area = stats[i]
    # How rounded the corners are: the share of the bounding box left empty
    # in a corner tells the radius (a quarter circle leaves r^2 (1 - pi/4)).
    corner = (labels[sy : sy + sh // 4, sx : sx + sw // 4] != i).sum()
    radius = float(np.sqrt(corner / (1 - np.pi / 4))) if corner else 0.0

    # The screen's exact shape (a CRT is not a plain rounded rectangle), as a
    # mask for the video: white where the screen is, cropped to its box.
    shape = (labels[sy : sy + sh, sx : sx + sw] == i).astype(np.uint8) * 255
    shape = cv2.morphologyEx(shape, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    mask = np.zeros((sh, sw, 4), np.uint8)
    mask[..., :3] = 255
    mask[..., 3] = cv2.GaussianBlur(shape, (3, 3), 0)
    mask_dest = OUT / f"{name}-screen.png"
    Image.fromarray(mask, "RGBA").resize((max(1, sw // 2), max(1, sh // 2)), Image.LANCZOS).save(mask_dest, optimize=True)
    print(f"ok {name}-screen mask -> {mask_dest}")

    im = Image.fromarray(np.dstack([rgb, (alpha * 255).round().astype(np.uint8)]), "RGBA")
    scale = min(1.0, MAX_SIDE / max(im.size))
    if scale < 1:
        im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    dest = OUT / f"{name}.webp"
    im.save(dest, "WEBP", quality=90, method=6)
    pct = lambda v, total: round(100 * v / total, 3)  # noqa: E731
    print(f"ok {name}: {im.width}x{im.height} -> {dest} ({dest.stat().st_size // 1024} KB)")
    print(f'   util.ts -> "{name}": [{im.width}, {im.height}, "webp"],')
    print(
        "   screen -> "
        f"left: {pct(sx, w)}%; top: {pct(sy, h)}%; width: {pct(sw, w)}%; height: {pct(sh, h)}%; "
        f"border-radius: {pct(radius, sw)}% / {pct(radius, sh)}%;  (fill {area / (sw * sh):.3f})"
    )


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    main(*sys.argv[1:3])
