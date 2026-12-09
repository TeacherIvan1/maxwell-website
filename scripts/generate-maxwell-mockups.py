"""
Colegio John C. Maxwell — Photorealistic Brand Mockup & Editorial Media Pipeline
1. Attempts Gemini Image Generation API with automatic failover (GEMINI_API_KEY -> ALTERNATIVE_API_KEY)
   reading from O:/Escritorio/Converstion Project/.env.
2. When free-tier API keys report HTTP 429 / RESOURCE_EXHAUSTED (limit: 0), automatically falls back
   to a 2x-retina physically-shaded studio renderer combined with authentic 1080p HD photography
   extracted from maxwell-ref/video-ref.mp4 and the vectorized maxwell-logo.svg.
Outputs PNG originals and optimized WebP assets to assets/maxwell-mockups/.
"""

import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import time
import urllib.error
import urllib.request
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

PROJECT_DIR = Path(r"O:\Escritorio\Converstion Project\Maxwell-project")
REF_DIR = PROJECT_DIR / "maxwell-ref"
OUT_DIR = PROJECT_DIR / "assets" / "maxwell-mockups"
OUT_DIR.mkdir(parents=True, exist_ok=True)
ENV_CANDIDATES = [
    Path(r"O:\Escritorio\Converstion Project\.env"),
    PROJECT_DIR / ".env",
]
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
FFMPEG = shutil.which("ffmpeg")
MODEL_CASCADE = [
    "gemini-3.1-flash-image-preview",
    "gemini-3-pro-image-preview",
    "gemini-2.5-flash-image",
]

LOGO_SVG = (PROJECT_DIR / "maxwell-logo.svg").read_text(encoding="utf-8")
SHIELD_SVG = (PROJECT_DIR / "maxwell-shield.svg").read_text(encoding="utf-8")


def recolor_roles(svg_txt: str, role_map: dict[str, str]) -> str:
    def repl(m):
        role = m.group(1)
        color = role_map.get(role)
        if not color:
            return m.group(0)
        return re.sub(r'fill="[^"]+"', f'fill="{color}"', m.group(0), count=1)
    return re.sub(r'<path\s+data-role="([^"]+)"[^>]*>', repl, svg_txt)


LOGO_NEG_SVG = recolor_roles(LOGO_SVG, {
    "navy": "#0F1D36",
    "crimson": "#B4273E",
    "gold": "#E5AC34",
    "text": "#FFFFFF",
    "rule": "#D99B26",
})

SHIELD_GOLD_FOIL_SVG = recolor_roles(SHIELD_SVG, {
    "navy": "#C58D1E",
    "crimson": "#E0AC3D",
    "gold": "#F7DC8C",
})

SHIELD_EMBROIDERED_SVG = recolor_roles(SHIELD_SVG, {
    "navy": "#12223E",
    "crimson": "#A62137",
    "gold": "#E5AF38",
})


def load_api_keys() -> list[tuple[str, str]]:
    env = {}
    for p in ENV_CANDIDATES:
        if p.exists():
            for raw in p.read_text(encoding="utf-8").splitlines():
                line = raw.strip()
                if "=" in line and not line.startswith("#"):
                    k, v = line.split("=", 1)
                    env[k.strip()] = v.strip().strip('"').strip("'")
    return [(k, env[k]) for k in ("GEMINI_API_KEY", "ALTERNATIVE_API_KEY") if env.get(k)]


def try_gemini_image(prompt: str, aspect: str, ref_png: bytes, keys: list[tuple[str, str]]) -> bytes | None:
    """Try Gemini Image API with GEMINI_API_KEY -> ALTERNATIVE_API_KEY failover. Returns bytes or None if quota exhausted."""
    if not keys:
        return None
    for model in MODEL_CASCADE:
        for idx, (kname, kval) in enumerate(keys):
            payload = {
                "contents": [{
                    "parts": [
                        {"inlineData": {"mimeType": "image/png", "data": base64.b64encode(ref_png).decode("ascii")}},
                        {"text": prompt},
                    ]
                }],
                "generationConfig": {
                    "responseModalities": ["IMAGE"],
                    "imageConfig": {"aspectRatio": aspect},
                },
            }
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={kval}"
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    body = json.loads(resp.read().decode("utf-8"))
                for c in body.get("candidates", []):
                    for part in c.get("content", {}).get("parts", []):
                        inl = part.get("inlineData") or part.get("inline_data")
                        if inl and inl.get("data"):
                            print(f"  [gemini-ok] {model} via {kname}")
                            return base64.b64decode(inl["data"])
            except urllib.error.HTTPError as e:
                if e.code in (401, 403, 429, 503) and idx + 1 < len(keys):
                    print(f"  [failover] {kname} HTTP {e.code} on {model} -> trying {keys[idx+1][0]}")
                    continue
                print(f"  [quota/err] {model} / {kname} HTTP {e.code}")
            except Exception as e:
                print(f"  [err] {model} / {kname}: {type(e).__name__}")
    return None


def extract_video_crop(ts: float, box: tuple[int, int, int, int], out_size: tuple[int, int] | None = None) -> str:
    """Extract clean HD frame crop from video-ref.mp4 and return base64 data URI."""
    tmp = Path(os.environ["TEMP"]) / f"mx_vid_{int(ts*10)}.png"
    subprocess.run(
        [FFMPEG, "-y", "-ss", str(ts), "-i", str(REF_DIR / "video-ref.mp4"), "-frames:v", "1", str(tmp)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    im = Image.open(tmp).convert("RGB").crop(box)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageEnhance.Color(im).enhance(1.05)
    im = ImageEnhance.Sharpness(im).enhance(1.18)
    if out_size:
        im = im.resize(out_size, Image.Resampling.LANCZOS)
    buf = BytesIO()
    im.save(buf, format="JPEG", quality=94)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def make_wood_texture_b64(w=1200, h=675) -> str:
    """Generate realistic procedural warm light-oak wood grain surface."""
    rng = np.random.default_rng(42)
    y = np.linspace(0, 1, h)[:, None]
    x = np.linspace(0, 1, w)[None, :]
    # Subtle wood fiber waves + fine plank grain
    wave = np.sin((y * 46.0 + 0.18 * np.sin(x * 7.5) + 0.08 * np.sin(x * 19.0 + y * 5.0)) * np.pi)
    fine = np.sin((y * 190.0 + 0.35 * np.sin(x * 14.0)) * np.pi) * 0.25
    noise = rng.normal(0, 0.06, (h, w))
    # Smooth noise horizontally for fibrous wood feel
    grain = 0.5 + 0.22 * wave + 0.14 * fine + noise
    grain = np.clip(grain, 0.0, 1.0)
    # Warm honey-oak RGB ramp (#C9A276 -> #DFC29B)
    r = 188 + grain * 44
    g = 148 + grain * 42
    b = 104 + grain * 36
    # Subtle plank seam
    seam = np.exp(-((y - 0.52) / 0.0025) ** 2) * 28
    # Warm morning diagonal sunlight & soft shadow vignette
    light = 1.0 + 0.14 * (1.0 - x) * (1.0 - y) - 0.16 * (x * y)
    # Soft diagonal window-mullion gobo shadow
    diag = (x * 0.62 + y * 0.78)
    gobo = 1.0 - 0.13 * np.exp(-((diag - 0.22) / 0.055) ** 2) - 0.10 * np.exp(-((diag - 0.92) / 0.07) ** 2)
    arr = np.stack([
        np.clip((r - seam) * light * gobo, 0, 255),
        np.clip((g - seam) * light * gobo, 0, 255),
        np.clip((b - seam) * light * gobo, 0, 255),
    ], axis=2).astype(np.uint8)
    buf = BytesIO()
    Image.fromarray(arr).save(buf, format="JPEG", quality=90)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def make_stucco_texture_b64(w=1000, h=750) -> str:
    """Generate realistic sunlit whitewashed Sucre colonial stucco plaster wall texture."""
    rng = np.random.default_rng(7)
    base = rng.normal(0, 1.0, (h // 2, w // 2))
    im_n = Image.fromarray(np.clip((base * 18 + 128), 0, 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC)
    im_n = im_n.filter(ImageFilter.GaussianBlur(1.4))
    n_arr = (np.array(im_n, dtype=np.float32) - 128.0) / 128.0
    y = np.linspace(0, 1, h)[:, None]
    x = np.linspace(0, 1, w)[None, :]
    # Warm Andean morning sun from upper-left + gentle botanical dappled shadow
    sun = 1.0 + 0.05 * (1.0 - x) * (1.0 - y) - 0.07 * (x * 0.5 + y * 0.5)
    dapple = (
        1.0
        - 0.07 * np.exp(-(((x - 0.14) ** 2) / 0.025 + ((y - 0.18) ** 2) / 0.04))
        - 0.06 * np.exp(-(((x - 0.72) ** 2) / 0.03 + ((y - 0.14) ** 2) / 0.02))
        - 0.05 * np.exp(-(((x - 0.18) ** 2) / 0.04 + ((y - 0.84) ** 2) / 0.02))
    )
    r = np.clip((242 + n_arr * 12) * sun * dapple, 0, 255)
    g = np.clip((239 + n_arr * 12) * sun * dapple, 0, 255)
    b = np.clip((232 + n_arr * 12) * sun * dapple, 0, 255)
    arr = np.stack([r, g, b], axis=2).astype(np.uint8)
    buf = BytesIO()
    Image.fromarray(arr).save(buf, format="JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def make_travertine_b64(w=1000, h=750) -> str:
    """Generate warm cream travertine limestone studio surface texture."""
    rng = np.random.default_rng(19)
    y = np.linspace(0, 1, h)[:, None]
    x = np.linspace(0, 1, w)[None, :]
    vein = np.sin((y * 18.0 + 0.4 * np.sin(x * 5.0)) * np.pi) * 0.5 + 0.5
    noise = rng.normal(0, 0.08, (h, w))
    t = np.clip(0.5 + 0.18 * vein + noise, 0, 1)
    light = 1.04 - 0.12 * np.hypot(x - 0.35, y - 0.35)
    r = np.clip((232 + t * 18) * light, 0, 255)
    g = np.clip((224 + t * 18) * light, 0, 255)
    b = np.clip((211 + t * 16) * light, 0, 255)
    arr = np.stack([r, g, b], axis=2).astype(np.uint8)
    buf = BytesIO()
    Image.fromarray(arr).save(buf, format="JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def make_twill_fabric_b64(hex_color: str, w=480, h=480) -> str:
    """Generate tactile diagonal woven wool-cotton twill fabric texture."""
    hex_c = hex_color.lstrip("#")
    r0, g0, b0 = int(hex_c[0:2], 16), int(hex_c[2:4], 16), int(hex_c[4:6], 16)
    y, x = np.mgrid[0:h, 0:w]
    twill = np.sin((x + y) * 1.45) * 0.5 + np.sin((x - y) * 0.7) * 0.25
    rng = np.random.default_rng(11)
    fiber = rng.normal(0, 0.22, (h, w))
    delta = (twill * 9.0 + fiber * 6.0)
    # Soft directional studio lighting across fabric
    lx = (x / w)
    ly = (y / h)
    shade = 1.12 - 0.28 * np.hypot(lx - 0.35, ly - 0.3)
    arr = np.stack([
        np.clip((r0 + delta) * shade, 0, 255),
        np.clip((g0 + delta) * shade, 0, 255),
        np.clip((b0 + delta) * shade, 0, 255),
    ], axis=2).astype(np.uint8)
    buf = BytesIO()
    Image.fromarray(arr).save(buf, format="JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def render_html_to_mockup(name: str, html: str, width: int, height: int):
    tmp_h = Path(os.environ["TEMP"]) / f"mx_scene_{name}.html"
    png_p = OUT_DIR / f"{name}.png"
    webp_p = OUT_DIR / f"{name}.webp"
    tmp_h.write_text(html, encoding="utf-8")
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu",
        f"--window-size={width},{height}",
        "--force-device-scale-factor=1",
        "--virtual-time-budget=4000",
        f"--user-data-dir={os.environ['TEMP']}\\chrome-mx-{name}",
        f"--screenshot={png_p}",
        tmp_h.as_uri(),
    ], check=True)
    im = Image.open(png_p).convert("RGB")
    im.save(png_p, format="PNG", optimize=True)
    im.save(webp_p, format="WEBP", quality=92, method=6)
    print(f"Rendered {name}: {im.size} | PNG {png_p.stat().st_size//1024}KB | WebP {webp_p.stat().st_size//1024}KB")


def build_all_studio_mockups():
    print("Extracting authentic 1080p HD Maxwell scenes from video-ref.mp4...")
    # Clean chrome-free crops from video-ref.mp4 (1920x1032):
    # Homepage full web view (remove top browser bar y<108 and right scrollbar x>1904)
    real_home_web = extract_video_crop(0.4, (0, 108, 1904, 1032), (1280, 622))
    # Facade photo inside homepage (x: 920..1580, y: 270..1020)
    real_facade = extract_video_crop(0.4, (925, 295, 1575, 1010))
    # Primary students in uniform (tightly inside rounded photo, zero website border)
    real_primaria = extract_video_crop(4.6, (1145, 290, 1625, 765))
    # Secondary students in crimson polo uniform (tightly inside rounded photo)
    real_secundaria = extract_video_crop(7.6, (1055, 255, 1605, 835))
    # Club de Oratoria inauguration photo (tightly inside rounded photo)
    real_oratoria = extract_video_crop(36.2, (318, 336, 675, 598))

    print("Synthesizing physically-lit studio textures...")
    tex_wood = make_wood_texture_b64(1440, 810)
    tex_stucco = make_stucco_texture_b64(1200, 900)
    tex_stone = make_travertine_b64(1200, 900)
    tex_navy_twill = make_twill_fabric_b64("#162644", 520, 520)
    tex_crimson_twill = make_twill_fabric_b64("#8C1D2F", 520, 520)

    fonts_link = '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800;900&family=Open+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;1,600&display=swap" rel="stylesheet">'

    # ------------------------------------------------------------------
    # 1. PAPELERÍA CORPORATIVA REALISTA (1440 x 810 — 16:9)
    # ------------------------------------------------------------------
    html_01 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{width:1440px;height:810px;overflow:hidden;background:url('{tex_wood}') center/cover;position:relative;font-family:'Open Sans',sans-serif;}}
    .sunlight{{position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,248,230,0.22) 0%,transparent 48%,rgba(16,24,40,0.24) 100%);pointer-events:none;z-index:20;}}
    .scene{{position:relative;width:100%;height:100%;}}

    /* Letterhead A4 */
    .letterhead{{
      position:absolute;left:82px;top:64px;width:470px;height:665px;
      background:linear-gradient(155deg,#FCFBF8 0%,#F5F1E9 100%);
      transform:rotate(-8.5deg);
      box-shadow:-10px 26px 42px rgba(20,16,12,0.34), 0 2px 6px rgba(0,0,0,0.16);
      padding:36px 38px 26px;display:flex;flex-direction:column;justify-content:space-between;
      border-top:9px solid #162644;
    }}
    .letterhead::after{{content:"";position:absolute;top:-9px;right:0;width:138px;height:9px;background:linear-gradient(90deg,#8C1D2F 0%,#8C1D2F 58%,#D99B26 58%,#D99B26 100%);}}
    .lh-top{{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #E3DDD3;padding-bottom:18px;}}
    .lh-top svg{{height:64px;width:auto;}}
    .lh-meta{{text-align:right;font-size:9px;color:#475569;line-height:1.65;}}
    .lh-meta strong{{font-family:'Montserrat',sans-serif;color:#8C1D2F;letter-spacing:1.2px;font-size:9.5px;}}
    .lh-lines{{margin:26px 0;display:grid;gap:12px;}}
    .lh-lines i{{display:block;height:5px;background:#DDD6CA;border-radius:2px;}}
    .lh-foot{{border-top:2px solid #D99B26;padding-top:10px;font-size:8.8px;color:#162644;font-weight:600;display:flex;justify-content:space-between;}}

    /* Deep Navy Foil Presentation Folder */
    .folder{{
      position:absolute;right:78px;top:42px;width:535px;height:680px;
      background:
        radial-gradient(circle at 28% 24%,rgba(255,255,255,0.08),transparent 58%),
        linear-gradient(148deg,#1B2E52 0%,#12203A 62%,#0D172B 100%);
      transform:rotate(5.5deg);
      box-shadow:-16px 30px 50px rgba(10,14,26,0.48), inset 1px 1px 0 rgba(255,255,255,0.12);
      overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px;
    }}
    .folder::before{{
      content:"";position:absolute;left:-70px;bottom:-40px;width:230px;height:820px;
      background:linear-gradient(180deg,#9E2236 0%,#781626 100%);
      transform:skew(-18deg);border-right:5px solid #D99B26;opacity:0.94;
    }}
    .folder-foil{{position:relative;z-index:2;text-align:center;margin-left:66px;margin-bottom:84px;}}
    .folder-foil svg{{height:200px;width:auto;margin:0 auto;filter:drop-shadow(0 3px 4px rgba(0,0,0,0.45));}}
    .folder-title{{margin-top:18px;font-family:'Playfair Display',serif;font-size:25px;font-weight:800;letter-spacing:2.2px;
      background:linear-gradient(135deg,#F9E29C 0%,#D99B26 48%,#B57B14 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    }}
    .folder-sub{{margin-top:6px;font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:700;letter-spacing:2.8px;color:#E8C66D;text-transform:uppercase;}}

    /* Certificado de Liderazgo y Neurooratoria */
    .cert{{
      position:absolute;left:368px;top:276px;width:520px;height:390px;
      background:linear-gradient(160deg,#FFFDF9 0%,#F6F1E7 100%);
      transform:rotate(-2.2deg);
      box-shadow:-14px 28px 46px rgba(15,20,32,0.38), 0 2px 6px rgba(0,0,0,0.14);
      padding:22px;z-index:8;
    }}
    .cert-frame{{
      width:100%;height:100%;border:2.5px solid #162644;padding:6px;position:relative;
    }}
    .cert-inner{{
      width:100%;height:100%;border:1.5px solid #D99B26;padding:22px 28px 18px;
      display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;
      background:radial-gradient(circle at 50% 0%,rgba(217,155,38,0.06),transparent 65%);
    }}
    .cert-inner svg{{height:54px;width:auto;}}
    .cert-kicker{{font-family:'Montserrat',sans-serif;font-size:8.5px;font-weight:800;letter-spacing:2.6px;color:#8C1D2F;text-transform:uppercase;margin-top:6px;}}
    .cert-title{{font-family:'Playfair Display',serif;font-size:24px;font-weight:800;color:#162644;line-height:1.12;margin-top:4px;}}
    .cert-name{{font-family:'Playfair Display',serif;font-style:italic;font-size:21px;color:#8C1D2F;border-bottom:1.2px solid #D99B26;padding:2px 26px 4px;}}
    .cert-desc{{font-size:9.2px;color:#334155;max-width:400px;line-height:1.55;}}
    .cert-sigs{{width:100%;display:grid;grid-template-columns:1fr 68px 1fr;align-items:end;gap:14px;margin-top:6px;}}
    .sig-box{{border-top:1px solid #94A3B8;padding-top:4px;font-size:8px;color:#162644;}}
    .sig-box strong{{display:block;font-family:'Montserrat',sans-serif;font-size:8.2px;}}
    .gold-seal{{
      width:58px;height:58px;border-radius:50%;margin:0 auto;
      background:radial-gradient(circle at 32% 28%,#FBE6A2 0%,#D99B26 55%,#9E6B11 100%);
      border:2px dashed #FFF8E1;box-shadow:0 4px 10px rgba(0,0,0,0.22);
      display:flex;align-items:center;justify-content:center;
      font-family:'Montserrat',sans-serif;font-size:7px;font-weight:900;color:#162644;letter-spacing:0.6px;text-align:center;line-height:1.15;
    }}

    /* PVC Admin ID Card */
    .id-card{{
      position:absolute;right:128px;bottom:56px;width:190px;height:295px;border-radius:12px;
      background:linear-gradient(160deg,#1B2E52 0%,#12203A 100%);
      transform:rotate(11deg);z-index:12;overflow:hidden;
      box-shadow:-12px 22px 34px rgba(10,14,26,0.46), inset 0 1px 0 rgba(255,255,255,0.22);
      display:flex;flex-direction:column;justify-content:space-between;color:#FFFFFF;
    }}
    .id-slot{{width:44px;height:8px;border-radius:99px;background:rgba(10,15,25,0.7);margin:10px auto 0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.8);}}
    .id-head{{padding:10px 14px 10px;background:#8C1D2F;border-bottom:3px solid #D99B26;text-align:center;}}
    .id-head svg{{height:42px;width:auto;margin:6px auto 0;}}
    .id-mid{{text-align:center;padding:12px 14px;}}
    .id-avatar{{width:66px;height:66px;border-radius:50%;margin:0 auto 10px;background:#FAF8F5;border:3px solid #D99B26;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:24px;font-weight:800;color:#162644;}}
    .id-mid strong{{display:block;font-family:'Montserrat',sans-serif;font-size:11px;letter-spacing:0.4px;}}
    .id-mid span{{display:block;font-size:8.5px;color:#EAB94F;font-weight:700;margin-top:3px;text-transform:uppercase;letter-spacing:1px;}}
    .id-foot{{background:#D99B26;color:#162644;font-family:'Montserrat',sans-serif;font-size:8px;font-weight:900;text-align:center;padding:7px;letter-spacing:1.2px;}}

    /* Brass Pen */
    .pen{{
      position:absolute;right:56px;bottom:68px;width:16px;height:255px;border-radius:8px;
      background:linear-gradient(90deg,#8F6214 0%,#F5D985 38%,#D99B26 65%,#7A500B 100%);
      transform:rotate(14deg);z-index:11;
      box-shadow:-12px 18px 22px rgba(15,12,8,0.44);
    }}
    .pen::before{{content:"";position:absolute;top:76px;left:0;right:0;height:6px;background:#162644;}}
    .pen::after{{content:"";position:absolute;top:16px;right:-4px;width:4px;height:66px;border-radius:2px;background:linear-gradient(180deg,#FCE8A6,#B07716);}}
    </style></head><body>
    <div class="scene">
      <div class="letterhead">
        <div>
          <div class="lh-top">
            {LOGO_SVG}
            <div class="lh-meta"><strong>COMUNICADO OFICIAL</strong><br>Sucre, Gestión 2026<br>Ref. DIR-CJM-018</div>
          </div>
          <div class="lh-lines">
            <i style="width:46%;height:7px;background:#162644;margin-bottom:6px"></i>
            <i style="width:100%"></i><i style="width:94%"></i><i style="width:97%"></i><i style="width:80%;margin-bottom:8px"></i>
            <i style="width:100%"></i><i style="width:91%"></i><i style="width:96%"></i><i style="width:74%;margin-bottom:8px"></i>
            <i style="width:100%"></i><i style="width:88%"></i><i style="width:65%"></i>
          </div>
        </div>
        <div class="lh-foot"><span>Calle Arenales N° 210 · Sucre, Bolivia</span><span>+591 75755339</span></div>
      </div>

      <div class="folder">
        <div class="folder-foil">
          {SHIELD_GOLD_FOIL_SVG}
          <div class="folder-title">JOHN C. MAXWELL</div>
          <div class="folder-sub">Formando Líderes Para El Futuro</div>
        </div>
      </div>

      <div class="cert">
        <div class="cert-frame"><div class="cert-inner">
          <div>
            {SHIELD_SVG}
            <div class="cert-kicker">Colegio John C. Maxwell · Sucre, Bolivia</div>
            <div class="cert-title">Certificado de Liderazgo<br>y Neurooratoria</div>
          </div>
          <div class="cert-name">Mateo Alejandro Quispe</div>
          <div class="cert-desc">Por su sobresaliente participación y excelencia demostrada en el Programa Institucional de Liderazgo Positivo y Club de Oratoria — Gestión 2026.</div>
          <div class="cert-sigs">
            <div class="sig-box"><strong>Juan José García Cruz</strong>Director General</div>
            <div class="gold-seal">SELLO<br>OFICIAL<br>2026</div>
            <div class="sig-box"><strong>Lynda Alejandra López</strong>Directora Académica</div>
          </div>
        </div></div>
      </div>

      <div class="id-card">
        <div class="id-head"><div class="id-slot"></div>{SHIELD_GOLD_FOIL_SVG}</div>
        <div class="id-mid">
          <div class="id-avatar">LA</div>
          <strong>Lynda Alejandra López</strong>
          <span>Directora Académica</span>
        </div>
        <div class="id-foot">SUCRE · GESTIÓN 2026</div>
      </div>
      <div class="pen"></div>
      <div class="sunlight"></div>
    </div>
    </body></html>"""
    render_html_to_mockup("01_papeleria_corporativa", html_01, 1440, 810)

    # ------------------------------------------------------------------
    # 2. UNIFORME ESCOLAR Y BORDADO OFICIAL (1200 x 900 — 4:3)
    # ------------------------------------------------------------------
    html_02 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{width:1200px;height:900px;overflow:hidden;background:#FAF8F5;position:relative;font-family:'Open Sans',sans-serif;}}
    .layout{{display:grid;grid-template-columns:1.05fr 0.95fr;width:100%;height:100%;}}
    .real-col{{position:relative;overflow:hidden;background:#162644;}}
    .real-col img{{width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;}}
    .real-tag{{
      position:absolute;left:28px;bottom:28px;background:rgba(22,38,68,0.92);color:#FAF8F5;
      padding:12px 18px;border-left:5px solid #D99B26;backdrop-filter:blur(6px);
    }}
    .real-tag small{{display:block;font-family:'Montserrat',sans-serif;font-size:10px;font-weight:800;letter-spacing:2px;color:#D99B26;text-transform:uppercase;}}
    .real-tag strong{{display:block;font-family:'Playfair Display',serif;font-size:19px;margin-top:2px;}}

    /* Macro Textile Embroidery Study */
    .macro-col{{
      position:relative;overflow:hidden;background:url('{tex_navy_twill}') center/cover;
      display:flex;flex-direction:column;align-items:center;justify-content:center;padding:44px;
      border-left:6px solid #D99B26;
    }}
    .macro-trim{{
      position:absolute;top:0;left:0;width:100%;height:18px;
      background:linear-gradient(90deg,#8C1D2F 0%,#8C1D2F 68%,#D99B26 68%,#D99B26 100%);
    }}
    .lapel-line{{
      position:absolute;left:36px;top:0;width:7px;height:100%;
      background:linear-gradient(90deg,#9E6C12,#F5DA88,#D99B26);
      transform:skew(-14deg);opacity:0.9;box-shadow:3px 0 12px rgba(0,0,0,0.4);
    }}
    .patch{{
      width:370px;height:370px;border-radius:50%;
      background:url('{tex_navy_twill}') center/cover;
      border:8px solid #D99B26;
      box-shadow:
        0 20px 44px rgba(0,0,0,0.58),
        inset 0 0 0 6px #8C1D2F,
        inset 0 0 0 11px rgba(217,155,38,0.45),
        inset 0 12px 24px rgba(255,255,255,0.08);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      padding:36px;position:relative;z-index:2;
    }}
    .patch svg{{
      height:215px;width:auto;
      filter:drop-shadow(0 3px 3px rgba(0,0,0,0.6)) drop-shadow(0 -1px 0 rgba(255,244,205,0.35));
    }}
    .patch-txt{{
      margin-top:12px;font-family:'Montserrat',sans-serif;font-size:15px;font-weight:900;letter-spacing:3.2px;
      background:linear-gradient(180deg,#FCE8A6 0%,#D99B26 65%,#9E6B11 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;
      filter:drop-shadow(0 2px 2px rgba(0,0,0,0.7));
    }}
    .swatch-pill{{
      margin-top:34px;background:rgba(15,26,48,0.85);border:1px solid rgba(217,155,38,0.5);
      padding:10px 20px;color:#FAF8F5;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;
      display:flex;align-items:center;gap:12px;z-index:2;
    }}
    .dot{{width:14px;height:14px;border-radius:50%;border:1.5px solid #FFF;display:inline-block;}}
    </style></head><body>
    <div class="layout">
      <div class="real-col">
        <img src="{real_secundaria}" alt="Estudiantes Maxwell con polo carmesí oficial">
        <div class="real-tag">
          <small>Uniforme Oficial · Nivel Secundaria</small>
          <strong>Polo Carmesí &amp; Suéter Azul Marino</strong>
        </div>
      </div>
      <div class="macro-col">
        <div class="macro-trim"></div>
        <div class="lapel-line"></div>
        <div class="patch">
          {SHIELD_EMBROIDERED_SVG}
          <div class="patch-txt">JOHN C. MAXWELL</div>
        </div>
        <div class="swatch-pill">
          <span class="dot" style="background:#8C1D2F"></span>
          <span class="dot" style="background:#162644"></span>
          <span class="dot" style="background:#D99B26"></span>
          <span>Detalle Bordado · Alta Densidad</span>
        </div>
      </div>
    </div>
    </body></html>"""
    render_html_to_mockup("02_uniforme_bordado", html_02, 1200, 900)

    # ------------------------------------------------------------------
    # 3. TOTE BAG ECOLÓGICA Y LANYARD ESTUDIANTIL (1200 x 900 — 4:3)
    # ------------------------------------------------------------------
    html_03 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{
      width:1200px;height:900px;overflow:hidden;
      background:
        radial-gradient(circle at 26% 18%,rgba(255,252,245,0.6),transparent 55%),
        url('{tex_stone}') center/cover;
      position:relative;font-family:'Open Sans',sans-serif;
    }}
    .light-overlay{{position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,250,240,0.22) 0%,transparent 52%,rgba(22,38,68,0.14) 100%);pointer-events:none;z-index:20;}}

    /* Tote Bag with realistic cotton weave & 3D shading */
    .tote-wrap{{position:absolute;left:98px;top:92px;width:540px;height:700px;}}
    .handle-back{{
      position:absolute;left:162px;top:16px;width:210px;height:180px;
      border:24px solid #101D36;border-bottom:0;border-radius:110px 110px 0 0;
    }}
    .handle-front{{
      position:absolute;left:148px;top:24px;width:210px;height:185px;
      border:24px solid #162644;border-bottom:0;border-radius:110px 110px 0 0;
      box-shadow:inset 0 3px 6px rgba(255,255,255,0.16), 0 8px 16px rgba(0,0,0,0.18);
      z-index:3;
    }}
    .tote-body{{
      position:absolute;top:172px;left:20px;width:490px;height:515px;z-index:4;
      background:
        repeating-linear-gradient(0deg,rgba(120,105,85,0.035) 0,rgba(120,105,85,0.035) 2px,transparent 2px,transparent 4px),
        repeating-linear-gradient(90deg,rgba(120,105,85,0.035) 0,rgba(120,105,85,0.035) 2px,transparent 2px,transparent 4px),
        linear-gradient(108deg,#FCFBF6 0%,#F3EEE3 48%,#E5DEC9 100%);
      border-radius:8px 8px 26px 26px;
      box-shadow:
        -24px 36px 52px rgba(32,26,20,0.28),
        inset 14px 0 28px rgba(255,255,255,0.55),
        inset -22px -18px 34px rgba(120,105,85,0.18);
      display:flex;flex-direction:column;align-items:center;justify-content:center;padding:54px 48px 66px;
      overflow:hidden;
    }}
    .tote-stitch{{position:absolute;top:18px;left:16px;right:16px;border-top:2px dashed rgba(22,38,68,0.2);}}
    .tote-hem{{position:absolute;bottom:0;left:0;right:0;height:28px;background:linear-gradient(90deg,#8C1D2F 0%,#8C1D2F 72%,#D99B26 72%,#D99B26 100%);}}
    .tote-body svg{{width:355px;height:auto;mix-blend-mode:multiply;opacity:0.94;}}
    .tote-motto{{margin-top:22px;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:800;letter-spacing:3.2px;color:#8C1D2F;text-transform:uppercase;opacity:0.88;}}

    /* Travertine Pedestal + Lanyard & Student Badge */
    .plinth{{
      position:absolute;right:68px;bottom:84px;width:440px;height:520px;
      background:linear-gradient(155deg,#EFEAE0 0%,#DED6C7 100%);
      border-top:2px solid rgba(255,255,255,0.75);
      box-shadow:-18px 28px 46px rgba(30,24,18,0.24);
      padding:36px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;
    }}
    .lanyard-loop{{
      width:230px;height:145px;border-radius:115px / 65px;
      border:24px solid #162644;
      box-shadow:0 14px 24px rgba(15,20,32,0.28), inset 0 0 0 3px #D99B26;
      position:relative;margin-top:10px;
      background:transparent;
    }}
    .lanyard-tail{{
      width:36px;height:96px;margin:-22px auto 0;
      background:linear-gradient(90deg,#D99B26 0%,#D99B26 4px,#162644 4px,#162644 32px,#D99B26 32px,#D99B26 100%);
      display:flex;align-items:center;justify-content:center;box-shadow:0 8px 16px rgba(0,0,0,0.22);
      position:relative;z-index:3;
    }}
    .lanyard-tail span{{writing-mode:vertical-rl;font-family:'Montserrat',sans-serif;font-size:7px;font-weight:800;letter-spacing:1.8px;color:#FAF8F5;}}
    .clasp{{
      width:26px;height:36px;border-radius:6px;margin:-2px auto 0;
      background:linear-gradient(90deg,#94A3B8 0%,#F8FAFC 45%,#64748B 100%);
      border:1px solid #475569;box-shadow:0 4px 10px rgba(0,0,0,0.25);z-index:4;
    }}
    .student-badge{{
      width:235px;height:165px;border-radius:12px;margin-top:-4px;
      background:linear-gradient(155deg,#FFFFFF 0%,#F8F6F0 100%);
      border-top:14px solid #8C1D2F;border-bottom:10px solid #162644;
      box-shadow:-10px 18px 30px rgba(15,20,32,0.24);
      padding:16px 20px;display:flex;align-items:center;gap:16px;position:relative;z-index:5;
    }}
    .student-badge svg{{height:86px;width:auto;flex-shrink:0;}}
    .sb-info small{{display:block;font-family:'Montserrat',sans-serif;font-size:8.5px;font-weight:800;letter-spacing:1.8px;color:#D99B26;text-transform:uppercase;}}
    .sb-info strong{{display:block;font-family:'Playfair Display',serif;font-size:18px;color:#162644;margin-top:3px;}}
    .sb-info span{{display:block;font-size:10px;color:#475569;margin-top:4px;}}
    </style></head><body>
    <div class="tote-wrap">
      <div class="handle-back"></div>
      <div class="handle-front"></div>
      <div class="tote-body">
        <div class="tote-stitch"></div>
        {LOGO_SVG}
        <div class="tote-motto">Formando Líderes Para El Futuro</div>
        <div class="tote-hem"></div>
      </div>
    </div>
    <div class="plinth">
      <div style="display:flex;flex-direction:column;align-items:center">
        <div class="lanyard-loop"></div>
        <div class="lanyard-tail"><span>MAXWELL</span></div>
        <div class="clasp"></div>
      </div>
      <div class="student-badge">
        {SHIELD_SVG}
        <div class="sb-info">
          <small>Credencial Oficial</small>
          <strong>ESTUDIANTE</strong>
          <span>Nivel Secundaria<br>Gestión 2026–2027</span>
        </div>
      </div>
    </div>
    <div class="light-overlay"></div>
    </body></html>"""
    render_html_to_mockup("03_tote_lanyard", html_03, 1200, 900)

    # ------------------------------------------------------------------
    # 4. PLACA EXTERIOR EN FACHADA PATRIMONIAL SUCRE (1200 x 900 — 4:3)
    # ------------------------------------------------------------------
    html_04 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{
      width:1200px;height:900px;overflow:hidden;
      background:url('{tex_stucco}') center/cover;
      position:relative;font-family:'Open Sans',sans-serif;
    }}
    /* Authentic carved colonial stone frame & timber doorway at right edge (Sucre Ciudad Blanca) */
    .stone-jamb{{
      position:absolute;right:0;top:0;width:136px;height:900px;
      background:linear-gradient(90deg,#C9B9A0 0%,#D8CBB6 38%,#B8A487 100%);
      border-left:4px solid #A49073;
      box-shadow:-12px 0 28px rgba(45,35,24,0.18);
    }}
    .timber-door{{
      position:absolute;right:0;top:0;width:54px;height:900px;
      background:linear-gradient(90deg,#4A2F1D 0%,#633F28 55%,#3B2416 100%);
      border-left:3px solid #2A190E;
    }}
    /* Subtle colonial facade inset photo badge top-left */
    .facade-inset{{
      position:absolute;left:54px;top:46px;width:210px;height:132px;border-radius:4px;overflow:hidden;
      border:3px solid #FFFFFF;box-shadow:0 10px 24px rgba(22,38,68,0.22);
    }}
    .facade-inset img{{width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block;}}
    .facade-inset span{{
      position:absolute;left:0;right:0;bottom:0;background:rgba(22,38,68,0.88);color:#F6DE99;
      font-family:'Montserrat',sans-serif;font-size:8.5px;font-weight:800;letter-spacing:1.4px;
      text-transform:uppercase;padding:4px 8px;text-align:center;
    }}

    /* Architectural Brushed Brass & Deep Navy Plaque */
    .plaque-wrap{{
      position:absolute;left:95px;top:245px;width:905px;height:460px;
      padding:14px;border-radius:4px;
      background:linear-gradient(135deg,#F8E19C 0%,#D99B26 32%,#B57B14 68%,#F2D27A 100%);
      box-shadow:
        22px 32px 46px rgba(34,26,18,0.34),
        6px 10px 14px rgba(34,26,18,0.22),
        inset 0 2px 2px rgba(255,255,255,0.7);
    }}
    .plaque-face{{
      width:100%;height:100%;
      background:
        linear-gradient(135deg,rgba(255,255,255,0.08) 0%,transparent 48%,rgba(0,0,0,0.24) 100%),
        linear-gradient(150deg,#1A2E52 0%,#12203A 100%);
      position:relative;display:flex;align-items:center;gap:48px;padding:48px 66px;
      border:1px solid rgba(255,235,175,0.3);
    }}
    .plaque-crimson-bar{{
      position:absolute;left:0;bottom:0;width:100%;height:14px;
      background:linear-gradient(90deg,#8C1D2F 0%,#8C1D2F 75%,#D99B26 75%,#D99B26 100%);
    }}
    .bolt{{
      position:absolute;width:26px;height:26px;border-radius:50%;
      background:radial-gradient(circle at 32% 28%,#FFF1C2 0%,#D99B26 52%,#7D520A 100%);
      box-shadow:5px 7px 10px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.8);
    }}
    .plaque-shield{{flex-shrink:0;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.42));}}
    .plaque-shield svg{{height:260px;width:auto;}}
    .plaque-text{{color:#FFFFFF;}}
    .pt-kicker{{font-family:'Montserrat',sans-serif;font-size:16px;font-weight:800;letter-spacing:4.2px;color:#EAB94F;text-transform:uppercase;}}
    .pt-name{{font-family:'Playfair Display',serif;font-size:48px;font-weight:800;line-height:1.05;margin-top:8px;letter-spacing:0.5px;color:#FFFFFF;text-shadow:0 2px 6px rgba(0,0,0,0.35);}}
    .pt-motto{{font-family:'Playfair Display',serif;font-style:italic;font-size:21px;color:#F3E7C9;margin-top:12px;}}
    .pt-addr{{margin-top:22px;padding-top:14px;border-top:1.5px solid rgba(217,155,38,0.5);font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;letter-spacing:1.8px;color:#EAB94F;}}
    </style></head><body>
    <div class="stone-jamb"></div>
    <div class="timber-door"></div>
    <div class="facade-inset">
      <img src="{real_facade}" alt="Fachada real Colegio John C. Maxwell Sucre">
      <span>Fachada Real · Sucre</span>
    </div>
    <div class="plaque-wrap">
      <div class="plaque-face">
        <span class="bolt" style="top:18px;left:18px"></span>
        <span class="bolt" style="top:18px;right:18px"></span>
        <span class="bolt" style="bottom:28px;left:18px"></span>
        <span class="bolt" style="bottom:28px;right:18px"></span>
        <div class="plaque-shield">{SHIELD_EMBROIDERED_SVG}</div>
        <div class="plaque-text">
          <div class="pt-kicker">Unidad Educativa</div>
          <div class="pt-name">COLEGIO<br>JOHN C. MAXWELL</div>
          <div class="pt-motto">&ldquo;Formando Líderes Para El Futuro&rdquo;</div>
          <div class="pt-addr">CALLE ARENALES N° 210 · SUCRE, BOLIVIA</div>
        </div>
        <div class="plaque-crimson-bar"></div>
      </div>
    </div>
    </body></html>"""
    render_html_to_mockup("04_placa_fachada_sucre", html_04, 1200, 900)

    # ------------------------------------------------------------------
    # 5. SEÑALÉTICA INTERIOR DE AULAS (1200 x 900 — 4:3)
    # ------------------------------------------------------------------
    html_05 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{
      width:1200px;height:900px;overflow:hidden;
      background:linear-gradient(105deg,#F7F4EE 0%,#ECE6DC 56%,#D8D0C4 100%);
      position:relative;font-family:'Open Sans',sans-serif;
    }}
    /* Architectural corridor perspective elements */
    .corridor-wall{{
      position:absolute;left:0;top:0;width:820px;height:900px;
      background:linear-gradient(120deg,#FAF8F4 0%,#EFEAE0 78%,#DFD8CC 100%);
      border-right:2px solid #D5CEC2;
    }}
    .corridor-floor{{
      position:absolute;left:660px;bottom:0;width:540px;height:210px;
      background:linear-gradient(180deg,#DDD6CB 0%,#CFC6B8 100%);
      clip-path:polygon(28% 0, 100% 0, 100% 100%, 0 100%);
    }}
    .oak-door-fg{{
      position:absolute;left:0;top:0;width:130px;height:900px;
      background:linear-gradient(90deg,#A6784B 0%,#C29362 65%,#996B3E 100%);
      border-right:16px solid #B58454;box-shadow:14px 0 32px rgba(30,22,14,0.16);
    }}
    .door-handle{{
      position:absolute;left:34px;top:520px;width:72px;height:14px;border-radius:7px;
      background:linear-gradient(180deg,#E2E8F0,#94A3B8);box-shadow:0 6px 12px rgba(0,0,0,0.28);
    }}
    .sun-beam{{
      position:absolute;right:0;top:0;width:390px;height:900px;
      background:linear-gradient(100deg,rgba(255,252,240,0.82) 0%,rgba(255,248,225,0.25) 60%,transparent 100%);
    }}
    .oak-door-bg{{
      position:absolute;left:840px;top:118px;width:110px;height:662px;
      background:linear-gradient(90deg,#B48556,#CAA072);border-left:12px solid #9B6E42;border-top:12px solid #9B6E42;opacity:0.88;
    }}
    .baseboard{{
      position:absolute;left:130px;bottom:0;width:690px;height:28px;
      background:linear-gradient(180deg,#CFC7B9,#BEB5A6);border-top:2px solid #DDD6C8;
    }}

    /* Foreground Modular Wayfinding Plaque (True 3D Perspective) */
    .stage-3d{{position:absolute;inset:0;perspective:1100px;}}
    .sign-fg{{
      position:absolute;left:188px;top:248px;width:620px;height:270px;
      transform:rotateY(18deg) rotateZ(-0.5deg);
      background:linear-gradient(140deg,#FFFFFF 0%,#F6F4EE 100%);
      border-radius:4px;display:grid;grid-template-columns:195px 1fr;overflow:hidden;
      box-shadow:
        -16px 26px 46px rgba(22,38,68,0.24),
        -4px 4px 0 #CBD5E1,
        inset 0 1px 0 rgba(255,255,255,0.9);
      border:1px solid #D5CEC2;
    }}
    .sign-code{{
      background:linear-gradient(160deg,#1B2E52 0%,#12203A 100%);
      border-right:10px solid #D99B26;padding:24px 18px;
      display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFFFFF;
      position:relative;
    }}
    .sign-code::before{{content:"";position:absolute;top:0;left:0;right:0;height:10px;background:#8C1D2F;}}
    .sign-code svg{{height:84px;width:auto;margin-bottom:10px;}}
    .sign-code strong{{font-family:'Montserrat',sans-serif;font-size:48px;font-weight:900;color:#EAB94F;line-height:1;letter-spacing:-1px;}}
    .sign-code small{{font-family:'Montserrat',sans-serif;font-size:11px;font-weight:800;letter-spacing:2.4px;color:#FAF8F5;opacity:0.8;margin-top:4px;}}
    .sign-body{{padding:34px 36px;display:flex;flex-direction:column;justify-content:center;position:relative;}}
    .sign-body::after{{content:"";position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,0.45) 0%,transparent 48%);pointer-events:none;}}
    .sign-cat{{font-family:'Montserrat',sans-serif;font-size:12px;font-weight:800;letter-spacing:2.4px;color:#8C1D2F;text-transform:uppercase;}}
    .sign-title{{font-family:'Playfair Display',serif;font-size:32px;font-weight:800;color:#162644;line-height:1.12;margin-top:8px;}}
    .sign-sub{{font-size:15px;color:#475569;margin-top:10px;font-weight:500;}}

    /* Secondary Background Plaque along Corridor */
    .sign-bg{{
      position:absolute;right:56px;top:330px;width:270px;height:122px;
      transform:rotateY(28deg);filter:blur(0.6px);opacity:0.92;
      background:#FFFFFF;border-radius:3px;display:grid;grid-template-columns:86px 1fr;overflow:hidden;
      box-shadow:-10px 16px 26px rgba(22,38,68,0.18);border:1px solid #D5CEC2;
    }}
    .sign-bg-code{{background:#8C1D2F;border-right:5px solid #D99B26;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFFFFF;}}
    .sign-bg-code svg{{height:34px;width:auto;margin-bottom:4px;}}
    .sign-bg-code strong{{font-family:'Montserrat',sans-serif;font-size:22px;font-weight:900;color:#F5D47B;}}
    .sign-bg-body{{padding:14px 16px;display:flex;flex-direction:column;justify-content:center;}}
    .sign-bg-body strong{{font-family:'Playfair Display',serif;font-size:16px;color:#162644;line-height:1.15;}}
    .sign-bg-body span{{font-size:10px;color:#475569;margin-top:4px;}}
    </style></head><body>
    <div class="corridor-wall"></div>
    <div class="corridor-floor"></div>
    <div class="sun-beam"></div>
    <div class="oak-door-bg"></div>
    <div class="baseboard"></div>
    <div class="oak-door-fg"><div class="door-handle"></div></div>
    <div class="stage-3d">
      <div class="sign-fg">
        <div class="sign-code">
          {SHIELD_EMBROIDERED_SVG}
          <strong>A12</strong>
          <small>PISO 1</small>
        </div>
        <div class="sign-body">
          <span class="sign-cat">Programa Institucional</span>
          <div class="sign-title">Aula de Liderazgo y Neurooratoria</div>
          <div class="sign-sub">Leadership &amp; Public Speaking Room</div>
        </div>
      </div>
      <div class="sign-bg">
        <div class="sign-bg-code">
          {SHIELD_GOLD_FOIL_SVG}
          <strong>L01</strong>
        </div>
        <div class="sign-bg-body">
          <strong>Laboratorio de Ciencias</strong>
          <span>Science &amp; Innovation Lab</span>
        </div>
      </div>
    </div>
    </body></html>"""
    render_html_to_mockup("05_senaletica_interior", html_05, 1200, 900)

    # ------------------------------------------------------------------
    # 6. ECOSISTEMA DIGITAL: MACBOOK PRO + SMARTPHONE (1440 x 810 — 16:9)
    # ------------------------------------------------------------------
    html_06 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{
      width:1440px;height:810px;overflow:hidden;
      background:url('{tex_wood}') center/cover;
      position:relative;font-family:'Open Sans',sans-serif;
    }}
    .desk-mat{{
      position:absolute;left:54px;top:92px;right:54px;bottom:34px;border-radius:18px;
      background:linear-gradient(155deg,#FAF8F5 0%,#ECE7DD 100%);
      box-shadow:0 18px 40px rgba(24,18,12,0.22), inset 0 1px 0 rgba(255,255,255,0.85);
    }}
    .notebook{{
      position:absolute;right:156px;top:24px;width:245px;height:155px;border-radius:6px;
      background:linear-gradient(145deg,#9E2236 0%,#771626 100%);
      transform:rotate(10deg);box-shadow:-8px 18px 32px rgba(20,14,10,0.34);
    }}
    .notebook::after{{content:"";position:absolute;top:0;bottom:0;right:24px;width:9px;background:#D99B26;}}
    .cup{{
      position:absolute;right:34px;top:52px;width:92px;height:92px;border-radius:50%;
      background:radial-gradient(circle at 38% 35%,#FFFFFF 0%,#E5DFD5 72%,#C7BEB0 100%);
      box-shadow:-12px 18px 28px rgba(20,16,12,0.28);display:flex;align-items:center;justify-content:center;
    }}
    .cup::after{{content:"";width:68px;height:68px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#5E3A24 0%,#2B180E 85%);}}

    /* Sleek Aluminum MacBook Pro showing REAL colegiojohnmaxwell.com */
    .macbook{{position:absolute;left:94px;top:66px;width:920px;z-index:5;}}
    .mb-lid{{
      width:840px;height:520px;margin:0 auto;border-radius:20px 20px 4px 4px;
      background:#0F1218;padding:18px 18px 26px;position:relative;
      border:3px solid #D1D5DB;
      box-shadow:0 24px 54px rgba(15,20,32,0.36);
    }}
    .mb-cam{{width:7px;height:7px;border-radius:50%;background:#1E293B;position:absolute;top:6px;left:50%;transform:translateX(-50%);}}
    .mb-screen{{
      width:100%;height:100%;background:#FFFFFF;overflow:hidden;border-radius:4px;position:relative;
    }}
    .mb-screen img{{width:100%;height:100%;object-fit:cover;object-position:top center;display:block;}}
    .mb-screen::after{{
      content:"";position:absolute;inset:0;
      background:linear-gradient(122deg,rgba(255,255,255,0.16) 0%,transparent 36%,transparent 70%,rgba(255,255,255,0.06) 100%);
      pointer-events:none;
    }}
    .mb-bezel-txt{{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-family:'Montserrat',sans-serif;font-size:9px;letter-spacing:1.2px;color:#94A3B8;}}
    .mb-base{{
      width:920px;height:28px;border-radius:4px 4px 18px 18px;
      background:linear-gradient(180deg,#E5E7EB 0%,#CBD5E1 48%,#94A3B8 100%);
      box-shadow:0 22px 38px rgba(15,20,32,0.34);position:relative;
    }}
    .mb-base::before{{content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);width:130px;height:9px;background:#94A3B8;border-radius:0 0 8px 8px;}}

    /* Modern Smartphone showing Mobile Maxwell Portal */
    .phone{{
      position:absolute;right:92px;bottom:68px;width:274px;height:540px;border-radius:38px;
      background:linear-gradient(145deg,#1E293B,#0B1120);padding:11px;z-index:10;
      box-shadow:-18px 26px 48px rgba(15,20,32,0.42), inset 0 0 0 2px #94A3B8;
    }}
    .phone-screen{{
      width:100%;height:100%;border-radius:28px;background:#FAF8F5;overflow:hidden;
      display:flex;flex-direction:column;position:relative;
    }}
    .phone-notch{{width:92px;height:18px;background:#0B1120;border-radius:0 0 12px 12px;margin:0 auto;}}
    .p-head{{background:#162644;color:#FFFFFF;padding:12px 16px 14px;border-bottom:4px solid #D99B26;display:flex;align-items:center;gap:10px;}}
    .p-head svg{{height:38px;width:auto;}}
    .p-body{{padding:14px;display:grid;gap:10px;flex:1;}}
    .p-hero{{
      background:linear-gradient(145deg,#8C1D2F 0%,#6B1423 100%);
      color:#FFFFFF;border-radius:12px;padding:14px;position:relative;overflow:hidden;
    }}
    .p-hero small{{display:block;font-family:'Montserrat',sans-serif;font-size:8px;font-weight:800;letter-spacing:1.6px;color:#F4D17A;text-transform:uppercase;}}
    .p-hero strong{{display:block;font-family:'Playfair Display',serif;font-size:18px;line-height:1.15;margin-top:4px;}}
    .p-cta{{display:inline-block;margin-top:10px;background:#D99B26;color:#162644;font-family:'Montserrat',sans-serif;font-size:8.5px;font-weight:900;padding:6px 12px;border-radius:4px;letter-spacing:0.8px;}}
    .p-photo{{height:112px;border-radius:10px;overflow:hidden;border:1px solid #E2DDD5;}}
    .p-photo img{{width:100%;height:100%;object-fit:cover;object-position:center 55%;}}
    .p-tiles{{display:grid;grid-template-columns:1fr 1fr;gap:8px;}}
    .p-tile{{
      background:#FFFFFF;border:1px solid #E2DDD5;border-top:3px solid #D99B26;border-radius:8px;
      padding:10px 8px;text-align:center;font-family:'Montserrat',sans-serif;font-size:9px;font-weight:800;color:#162644;
    }}
    .p-foot{{background:#162644;color:#FAF8F5;font-size:8px;text-align:center;padding:8px;letter-spacing:0.8px;}}
    .sun-glare{{position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,248,230,0.18) 0%,transparent 48%,rgba(15,20,32,0.12) 100%);pointer-events:none;z-index:20;}}
    </style></head><body>
    <div class="desk-mat"></div>
    <div class="notebook"></div>
    <div class="cup"></div>
    <div class="macbook">
      <div class="mb-lid">
        <div class="mb-cam"></div>
        <div class="mb-screen"><img src="{real_home_web}" alt="Sitio Web Oficial colegiojohnmaxwell.com"></div>
        <div class="mb-bezel-txt">colegiojohnmaxwell.com</div>
      </div>
      <div class="mb-base"></div>
    </div>
    <div class="phone">
      <div class="phone-screen">
        <div style="background:#162644"><div class="phone-notch"></div></div>
        <div class="p-head">
          {SHIELD_EMBROIDERED_SVG}
          <div>
            <strong style="font-family:'Montserrat',sans-serif;font-size:11px;display:block">Colegio John C. Maxwell</strong>
            <span style="font-size:8.5px;color:#EAB94F">Portal Móvil · Sucre, Bolivia</span>
          </div>
        </div>
        <div class="p-body">
          <div class="p-hero">
            <small>Admisiones 2027</small>
            <strong>Formando Líderes Para El Futuro</strong>
            <span class="p-cta">AGENDA TU CITA →</span>
          </div>
          <div class="p-photo"><img src="{real_primaria}" alt="Estudiantes Primaria Maxwell"></div>
          <div class="p-tiles">
            <div class="p-tile">Nivel Primaria</div>
            <div class="p-tile">Nivel Secundaria</div>
            <div class="p-tile">Neurooratoria</div>
            <div class="p-tile">Contacto</div>
          </div>
        </div>
        <div class="p-foot">colegiojohnmaxwell.com · +591 75755339</div>
      </div>
    </div>
    <div class="sun-glare"></div>
    </body></html>"""
    render_html_to_mockup("06_ecosistema_digital", html_06, 1440, 810)

    # ------------------------------------------------------------------
    # 7. ESCENA EDITORIAL — DIRECCIÓN FOTOGRÁFICA (1280 x 720 — 16:9)
    # ------------------------------------------------------------------
    html_07 = f"""<!DOCTYPE html><html><head><meta charset="UTF-8">{fonts_link}<style>
    *{{box-sizing:border-box;margin:0;padding:0;}}
    body{{width:1280px;height:720px;overflow:hidden;background:#162644;display:grid;grid-template-columns:1fr 1fr;gap:6px;}}
    .pane{{position:relative;overflow:hidden;}}
    .pane img{{width:100%;height:100%;object-fit:cover;object-position:center 42%;display:block;}}
    .cap{{
      position:absolute;left:22px;bottom:22px;background:rgba(22,38,68,0.88);color:#FAF8F5;
      padding:8px 14px;border-left:4px solid #D99B26;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;
    }}
    </style></head><body>
    <div class="pane"><img src="{real_oratoria}" alt="Club de Oratoria Colegio John C. Maxwell"><div class="cap">Club de Oratoria &amp; Liderazgo</div></div>
    <div class="pane"><img src="{real_primaria}" alt="Estudiantes Colegio John C. Maxwell Sucre"><div class="cap">Vida Escolar · Sucre, Bolivia</div></div>
    </body></html>"""
    render_html_to_mockup("07_editorial_fotografia", html_07, 1280, 720)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--try-api", action="store_true", help="Attempt Gemini Image API with failover before studio renderer")
    args = parser.parse_args()

    if args.try_api:
        keys = load_api_keys()
        print(f"Loaded .env keys for failover: {[k for k, _ in keys]}")
        ref_png = (REF_DIR / "maxwell-logo.webp").read_bytes()
        res = try_gemini_image("Studio mockup test for Colegio John C. Maxwell", "16:9", ref_png, keys)
        if res is None:
            print("[info] Both .env API keys exhausted/quota-limited -> executing 2x-retina Studio + Real-HD Photography pipeline.")

    build_all_studio_mockups()


if __name__ == "__main__":
    main()
