"""
Separa uma folha de ilustrações (várias peças lado a lado em fundo verde
chapado, geradas no Flow) em arquivos WebP recortados, um por peça.

Uso (na raiz do projeto):
    python tools/podcast-art/split_sheet.py <folha.jpg> nome-1 nome-2 nome-3
    --escuro: peças para as seções marrons, sem o fio claro no contorno
    --grande: até 960 px, para artes que ocupam meia tela

As peças são lidas da esquerda para a direita: a primeira faixa vertical de
desenho vira nome-1, e assim por diante. Saída em public/akedah/art/.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from process_art import OUT, despill, drop_specks, matte_from_flat_background, solid_edge  # noqa: E402

MAX_SIDE = 640  # spot art; --grande keeps up to 960 px, for art that fills half a screen


def column_groups(alpha: np.ndarray, count: int) -> list[tuple[int, int]]:
    """The `count` widest-separated runs of columns that hold drawing."""
    filled = (alpha > 0.5).sum(axis=0) > 2
    runs, start = [], None
    for x, on in enumerate(filled):
        if on and start is None:
            start = x
        elif not on and start is not None:
            runs.append([start, x])
            start = None
    if start is not None:
        runs.append([start, len(filled)])
    # Merge the runs separated by the smallest gaps until `count` remain
    # (a bubble a little apart from its microphone belongs to it).
    while len(runs) > count:
        gaps = [runs[i + 1][0] - runs[i][1] for i in range(len(runs) - 1)]
        i = int(np.argmin(gaps))
        runs[i] = [runs[i][0], runs[i + 1][1]]
        del runs[i + 1]
    return [tuple(r) for r in runs]


def main(sheet: str, names: list[str], dark_ground: bool = False, max_side: int = MAX_SIDE) -> None:
    rgb = np.array(Image.open(sheet).convert("RGB"))
    alpha, bg = matte_from_flat_background(rgb)
    rgb = despill(rgb, alpha, bg)
    if dark_ground:
        rgb = solid_edge(rgb, alpha)
    alpha = drop_specks(alpha)
    for name, (x0, x1) in zip(names, column_groups(alpha, len(names))):
        part = alpha[:, x0:x1]
        ys, xs = np.where(part > 0.02)
        pad = 6
        y0, y1 = max(0, ys.min() - pad), min(part.shape[0], ys.max() + pad + 1)
        a0, a1 = max(0, x0 + xs.min() - pad), min(alpha.shape[1], x0 + xs.max() + pad + 1)
        # Keep only this column band, so a neighbour's edge never leaks in.
        cut = np.zeros_like(alpha)
        cut[:, x0:x1] = alpha[:, x0:x1]
        out = np.dstack([rgb, (cut * 255).round().astype(np.uint8)])[y0:y1, a0:a1]
        im = Image.fromarray(out, "RGBA")
        if max(im.size) > max_side:
            s = max_side / max(im.size)
            im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        dest = OUT / f"{name}.webp"
        im.save(dest, "WEBP", quality=90, method=6)
        print(f'ok {name}: {im.width}x{im.height} -> {dest} ({dest.stat().st_size // 1024} KB)')
        print(f'   util.ts -> "{name}": [{im.width}, {im.height}, "webp"],')


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], args[1:], dark_ground="--escuro" in sys.argv, max_side=960 if "--grande" in sys.argv else MAX_SIDE)
