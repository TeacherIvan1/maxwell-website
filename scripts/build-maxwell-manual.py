"""
Builds the complete standalone Brand Identity Manual for Colegio John C. Maxwell:
  O:/Escritorio/Converstion Project/Maxwell-project/manual_marca_maxwell.html
Embeds the vectorized official logo/shield SVG variants + all 7 optimized WebP studio mockups in base64.
"""
import base64
import re
from pathlib import Path

PROJECT = Path(r"O:\Escritorio\Converstion Project\Maxwell-project")
LOGO_SVG_PATH = PROJECT / "maxwell-logo.svg"
SHIELD_SVG_PATH = PROJECT / "maxwell-shield.svg"
MOCKUP_DIR = PROJECT / "assets" / "maxwell-mockups"
OUT_HTML = PROJECT / "manual_marca_maxwell.html"


def extract_inner(svg_text: str) -> str:
    m = re.search(r"<svg[^>]*>(.*)</svg>", svg_text, re.DOTALL)
    if not m:
        raise RuntimeError("Invalid SVG file")
    return m.group(1).strip()


def recolor_roles(svg_fragment: str, role_map: dict[str, str]) -> str:
    def repl(m):
        role = m.group(1)
        color = role_map.get(role)
        if not color:
            return m.group(0)
        return re.sub(r'fill="[^"]+"', f'fill="{color}"', m.group(0), count=1)
    return re.sub(r'<path\s+data-role="([^"]+)"[^>]*>', repl, svg_fragment)


def embed_webp_b64(stem: str) -> str:
    p = MOCKUP_DIR / f"{stem}.webp"
    if not p.exists():
        raise FileNotFoundError(f"Missing mockup asset: {p}")
    return "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode("ascii")


logo_raw = LOGO_SVG_PATH.read_text(encoding="utf-8")
shield_raw = SHIELD_SVG_PATH.read_text(encoding="utf-8")
logo_inner = extract_inner(logo_raw)
shield_inner = extract_inner(shield_raw)

# Extract exact viewBox from shield svg
vb_m = re.search(r'viewBox="([^"]+)"', shield_raw)
SHIELD_VB = vb_m.group(1) if vb_m else "0 0 428 549"
vb_parts = SHIELD_VB.split()
SHIELD_W, SHIELD_H = vb_parts[2], vb_parts[3]

# Official SVG color variants
logo_color = logo_inner
logo_negative = recolor_roles(logo_inner, {
    "navy": "#0F1D36",
    "crimson": "#B4273E",
    "gold": "#E6AD36",
    "text": "#FFFFFF",
    "rule": "#D99B26",
})
logo_mono_dark = recolor_roles(logo_inner, {
    "navy": "#162644",
    "crimson": "#3E4D6B",
    "gold": "#6F7C94",
    "text": "#162644",
    "rule": "#162644",
})
logo_mono_light = recolor_roles(logo_inner, {
    "navy": "#FFFFFF",
    "crimson": "#CBD5E1",
    "gold": "#E2E8F0",
    "text": "#FFFFFF",
    "rule": "#FFFFFF",
})
logo_bad_color = recolor_roles(logo_inner, {
    "navy": "#059669",
    "crimson": "#EC4899",
    "gold": "#38BDF8",
    "text": "#059669",
    "rule": "#EC4899",
})

shield_color = shield_inner
shield_negative = recolor_roles(shield_inner, {
    "navy": "#0F1D36",
    "crimson": "#B4273E",
    "gold": "#E6AD36",
})
shield_mono_dark = recolor_roles(shield_inner, {
    "navy": "#162644",
    "crimson": "#3E4D6B",
    "gold": "#6F7C94",
})
shield_gold = recolor_roles(shield_inner, {
    "navy": "#B37E18",
    "crimson": "#D99B26",
    "gold": "#F9E29C",
})

# Embedded photorealistic studio & real-HD mockups
IMG_PAPELERIA = embed_webp_b64("01_papeleria_corporativa")
IMG_UNIFORME = embed_webp_b64("02_uniforme_bordado")
IMG_TOTE_LANYARD = embed_webp_b64("03_tote_lanyard")
IMG_PLACA_SUCRE = embed_webp_b64("04_placa_fachada_sucre")
IMG_SENALETICA = embed_webp_b64("05_senaletica_interior")
IMG_DIGITAL = embed_webp_b64("06_ecosistema_digital")
IMG_EDITORIAL_FOTO = embed_webp_b64("07_editorial_fotografia")

svg_sprite = f"""<!-- OFFICIAL VECTOR SPRITE: COLEGIO JOHN C. MAXWELL -->
<svg aria-hidden="true" focusable="false" style="position:fixed;width:0;height:0;opacity:0;pointer-events:none;overflow:hidden;">
  <defs>
    <symbol id="maxwell-logo-color" viewBox="0 0 981 535">{logo_color}</symbol>
    <symbol id="maxwell-logo-negative" viewBox="0 0 981 535">{logo_negative}</symbol>
    <symbol id="maxwell-logo-mono-dark" viewBox="0 0 981 535">{logo_mono_dark}</symbol>
    <symbol id="maxwell-logo-mono-light" viewBox="0 0 981 535">{logo_mono_light}</symbol>
    <symbol id="maxwell-logo-bad-color" viewBox="0 0 981 535">{logo_bad_color}</symbol>
    <symbol id="maxwell-shield-color" viewBox="{SHIELD_VB}">{shield_color}</symbol>
    <symbol id="maxwell-shield-negative" viewBox="{SHIELD_VB}">{shield_negative}</symbol>
    <symbol id="maxwell-shield-mono-dark" viewBox="{SHIELD_VB}">{shield_mono_dark}</symbol>
    <symbol id="maxwell-shield-gold" viewBox="{SHIELD_VB}">{shield_gold}</symbol>
  </defs>
</svg>"""

html_doc = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#162644">
<title>Colegio John C. Maxwell — Manual de Identidad Institucional</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,700;0,800;1,600&display=swap" rel="stylesheet">

<style>
:root {{
  --maxwell-crimson: #8C1D2F;
  --maxwell-crimson-deep: #6E1523;
  --maxwell-navy: #162644;
  --maxwell-navy-deep: #0E192E;
  --maxwell-gold: #D99B26;
  --maxwell-gold-soft: #F7EBCE;
  --maxwell-slate: #2B303A;
  --maxwell-ivory: #FAF8F5;
  --white: #FFFFFF;
  --ink: #162644;
  --ink-muted: #4A5160;
  --line: #E2DDD5;
  --danger: #B91C1C;

  --serif: "Playfair Display", Georgia, serif;
  --display: "Montserrat", sans-serif;
  --body: "Open Sans", sans-serif;

  --page-width: 1100px;
}}

* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}}

html {{
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
}}

body {{
  background: #DDDAD4;
  color: var(--maxwell-slate);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}}

a {{ color: inherit; text-decoration: none; }}
svg {{ display: block; }}
button {{ font: inherit; }}

/* FLOATING SCREEN UTILITY BAR */
.screen-bar {{
  position: fixed;
  bottom: 18px;
  right: 20px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(22, 38, 68, 0.94);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(217, 155, 38, 0.55);
  padding: 6px 10px;
  border-radius: 999px;
  box-shadow: 0 10px 28px rgba(14, 25, 46, 0.3);
}}

.screen-bar a,
.screen-bar button {{
  background: transparent;
  border: none;
  color: var(--maxwell-ivory);
  font-family: var(--display);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s ease;
}}

.screen-bar a:hover {{ background: rgba(255, 255, 255, 0.12); }}
.screen-bar button.print-btn {{ background: var(--maxwell-gold); color: var(--maxwell-navy); }}
.screen-bar button.print-btn:hover {{ background: #e8ad36; }}

/* DOCUMENT CONTAINER */
.manual {{
  width: min(100%, var(--page-width));
  margin: 0 auto;
  background: var(--white);
  box-shadow: 0 0 64px rgba(14, 25, 46, 0.16);
}}

.page {{
  min-height: 760px;
  padding: 76px 8.5% 84px;
  position: relative;
  overflow: hidden;
}}

.page-light {{ background: var(--maxwell-ivory); color: var(--maxwell-slate); }}
.page-white {{ background: var(--white); color: var(--maxwell-slate); }}
.page-dark {{ background: var(--maxwell-navy); color: var(--white); }}
.page-crimson {{ background: var(--maxwell-crimson); color: var(--white); }}

/* PAGE NUMBER RIBBON & RUNNING FOOTER */
.page-number {{
  position: absolute;
  right: 7.5%;
  bottom: 26px;
  font-family: var(--display);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  opacity: 0.78;
  display: inline-flex;
  align-items: center;
  z-index: 3;
}}

.page-number::before {{
  content: "";
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-right: 9px;
  background: var(--maxwell-gold);
  transform: skew(-25deg);
}}

.page-running-brand {{
  position: absolute;
  left: 8.5%;
  bottom: 30px;
  font-family: var(--display);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.44;
  z-index: 3;
}}

/* PORTADA (COVER) */
.cover {{
  min-height: 860px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 58px 8.5%;
  background: var(--maxwell-navy);
  color: var(--white);
  position: relative;
  overflow: hidden;
}}

.cover::before {{
  content: "";
  position: absolute;
  width: 58%;
  height: 115%;
  right: -24%;
  top: -6%;
  background: var(--maxwell-crimson);
  transform: skew(-25deg);
  opacity: 0.92;
  border-left: 3px solid rgba(217, 155, 38, 0.58);
}}

.cover::after {{
  content: "";
  position: absolute;
  width: 44%;
  height: 18px;
  bottom: 0;
  left: 0;
  background: var(--maxwell-gold);
  transform: skew(-35deg) translateX(-18px);
}}

.cover-accent-line {{
  position: absolute;
  width: 12px;
  height: 120%;
  right: 33.8%;
  top: -10%;
  background: rgba(217, 155, 38, 0.16);
  transform: skew(-25deg);
  z-index: 1;
}}

.cover-top, .cover-center, .cover-bottom {{
  position: relative;
  z-index: 2;
}}

.cover-top {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(250, 248, 245, 0.22);
  padding-bottom: 18px;
}}

.cover-index,
.eyebrow {{
  font-family: var(--display);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.3px;
  text-transform: uppercase;
}}

.cover-center {{ padding: 48px 0 38px; }}

.cover-logo-wrap {{
  width: 300px;
  margin-bottom: 38px;
}}

.cover-logo-wrap svg {{ width: 100%; height: auto; }}

.cover-title {{
  font-family: var(--serif);
  font-size: clamp(46px, 7vw, 80px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.025em;
  max-width: 740px;
}}

.cover-title span {{ color: var(--maxwell-gold); }}

.cover-subtitle {{
  margin-top: 26px;
  font-family: var(--display);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #F4D58D;
}}

.cover-motto {{
  margin-top: 14px;
  max-width: 530px;
  font-size: 14px;
  line-height: 1.75;
  color: rgba(250, 248, 245, 0.85);
}}

.cover-bottom {{
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-top: 1px solid rgba(250, 248, 245, 0.28);
  padding-top: 20px;
  font-family: var(--display);
  font-size: 10px;
  font-weight: 700;
  color: rgba(250, 248, 245, 0.85);
  letter-spacing: 1.8px;
  text-transform: uppercase;
}}

/* HEADERS & TYPOGRAPHY */
.section-kicker {{
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 20px;
  font-family: var(--display);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2.2px;
  font-weight: 800;
  color: var(--maxwell-crimson);
}}

.page-dark .section-kicker,
.page-crimson .section-kicker {{
  color: #F4D58D;
}}

.section-kicker::before {{
  content: "";
  display: block;
  width: 14px;
  height: 22px;
  background: var(--maxwell-gold);
  transform: skew(-25deg);
  flex-shrink: 0;
}}

h1, h2 {{ font-family: var(--serif); }}
h3, h4 {{ font-family: var(--display); }}

h2 {{
  font-size: clamp(34px, 4.6vw, 52px);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--maxwell-navy);
}}

.page-dark h2,
.page-crimson h2 {{ color: var(--white); }}

h3 {{
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--maxwell-navy);
}}

.page-dark h3,
.page-crimson h3 {{ color: var(--white); }}

h4 {{
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: -0.01em;
}}

.lead {{
  max-width: 720px;
  font-size: 15.5px;
  line-height: 1.78;
  margin-top: 18px;
  color: var(--maxwell-slate);
}}

.page-dark .lead,
.page-crimson .lead {{
  color: var(--maxwell-ivory);
  opacity: 0.94;
}}

.body-copy {{
  font-size: 13px;
  line-height: 1.8;
  color: var(--ink-muted);
}}

.page-dark .body-copy,
.page-crimson .body-copy {{
  color: rgba(250, 248, 245, 0.86);
}}

.gold-text {{ color: var(--maxwell-gold); }}
.crimson-text {{ color: var(--maxwell-crimson); }}

.rule {{
  width: 100%;
  height: 1px;
  background: var(--line);
  margin: 26px 0;
}}

.page-dark .rule,
.page-crimson .rule {{
  background: rgba(250, 248, 245, 0.22);
}}

/* TABLE OF CONTENTS */
.toc-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 50px;
  margin-top: 34px;
}}

.toc-item {{
  display: grid;
  grid-template-columns: 56px 1fr;
  align-items: center;
  gap: 14px;
  padding: 16px 6px;
  border-bottom: 1px solid var(--line);
  transition: transform 0.18s ease, background 0.18s ease;
}}

.toc-item:hover {{
  background: var(--maxwell-ivory);
  transform: translateX(4px);
}}

.toc-number {{
  font-family: var(--display);
  font-size: 32px;
  font-weight: 900;
  letter-spacing: -0.04em;
  color: var(--maxwell-gold);
  -webkit-text-stroke: 1px var(--maxwell-navy);
}}

.toc-item strong {{
  display: block;
  font-family: var(--display);
  font-size: 13.5px;
  font-weight: 800;
  color: var(--maxwell-navy);
}}

.toc-item small {{
  display: block;
  color: var(--ink-muted);
  font-size: 10.5px;
  margin-top: 4px;
}}

/* CHAPTER OPENERS */
.chapter {{
  min-height: 410px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: var(--maxwell-ivory);
  position: relative;
  padding: 72px 8.5%;
  overflow: hidden;
  border-top: 1px solid var(--line);
}}

.chapter::before {{
  content: "";
  position: absolute;
  right: -55px;
  top: 42px;
  width: 280px;
  height: 280px;
  border: 1.5px solid rgba(140, 29, 47, 0.18);
  transform: rotate(45deg);
}}

.chapter::after {{
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 24%;
  height: 10px;
  background: var(--maxwell-gold);
  transform: skew(-30deg) translateX(-10px);
}}

.chapter-eyebrow {{
  font-family: var(--display);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.6px;
  text-transform: uppercase;
  color: var(--maxwell-crimson);
  margin-bottom: 10px;
  position: relative;
  z-index: 1;
}}

.chapter-number {{
  font-family: var(--display);
  font-size: clamp(88px, 13vw, 154px);
  line-height: 0.88;
  letter-spacing: -0.06em;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2.2px var(--maxwell-gold);
  position: relative;
  z-index: 1;
}}

.chapter h2 {{
  color: var(--maxwell-navy);
  font-size: clamp(34px, 4.6vw, 50px);
  margin-top: 12px;
  position: relative;
  z-index: 1;
  max-width: 680px;
}}

.chapter-desc {{
  margin-top: 14px;
  max-width: 580px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ink-muted);
  position: relative;
  z-index: 1;
}}

.chapter-dark {{
  background: var(--maxwell-navy);
  border-top: none;
}}

.chapter-dark .chapter-eyebrow {{ color: #F4D58D; }}
.chapter-dark .chapter-number {{ -webkit-text-stroke-color: var(--maxwell-gold); }}
.chapter-dark h2 {{ color: var(--white); }}
.chapter-dark .chapter-desc {{ color: rgba(250, 248, 245, 0.82); }}
.chapter-dark::before {{ border-color: rgba(217, 155, 38, 0.24); }}

/* GRIDS & PANELS */
.two-col {{ display: grid; grid-template-columns: 1fr 1fr; gap: 42px; align-items: start; }}
.two-col-center {{ align-items: center; }}
.three-col {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }}
.four-col {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }}
.five-col {{ display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }}

.info-block {{
  padding: 16px 0 10px;
  border-top: 2.5px solid var(--maxwell-gold);
}}

.info-block h3 {{ margin-bottom: 6px; font-size: 22px; }}
.info-block h4 {{ margin-bottom: 6px; color: var(--maxwell-navy); }}
.page-dark .info-block h4,
.page-crimson .info-block h4 {{ color: var(--white); }}

.info-block p {{ font-size: 12.2px; line-height: 1.7; color: var(--ink-muted); }}
.page-dark .info-block p,
.page-crimson .info-block p {{ color: rgba(250, 248, 245, 0.86); }}

.dark-panel {{
  background: var(--maxwell-navy);
  color: var(--white);
  padding: 34px;
  border-left: 5px solid var(--maxwell-gold);
}}

.dark-panel h3 {{ color: var(--white); font-family: var(--serif); }}
.dark-panel p {{ color: rgba(250, 248, 245, 0.86); }}

.gold-panel {{
  background: var(--maxwell-gold);
  color: var(--maxwell-navy);
  padding: 30px;
}}

.gold-panel h3, .gold-panel h4 {{ color: var(--maxwell-navy); font-family: var(--serif); }}
.gold-panel p {{ color: #101E38; }}

.pillar-card {{
  padding: 22px 20px;
  color: var(--white);
  border-radius: 3px;
  position: relative;
  overflow: hidden;
}}

.pillar-card h4 {{ font-family: var(--display); font-size: 14.5px; color: var(--white); margin-bottom: 8px; }}
.pillar-card p {{ font-size: 11.8px; line-height: 1.65; opacity: 0.92; }}

.card-editorial {{
  background: var(--white);
  border: 1px solid var(--line);
  border-top: 3px solid var(--maxwell-crimson);
  padding: 20px 22px;
}}

.page-white .card-editorial {{ background: var(--maxwell-ivory); }}

.metric {{
  font-family: var(--display);
  font-weight: 900;
  font-size: 34px;
  letter-spacing: -0.04em;
  line-height: 1;
  display: block;
  margin-bottom: 8px;
  color: var(--maxwell-navy);
}}

.page-dark .metric,
.page-crimson .metric {{ color: var(--maxwell-gold); }}

.tag {{
  display: inline-block;
  background: var(--maxwell-gold);
  color: var(--maxwell-navy);
  padding: 6px 12px;
  font-family: var(--display);
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin: 4px 5px 4px 0;
}}

.tag-crimson {{
  background: var(--maxwell-crimson);
  color: var(--white);
}}

/* LISTS */
.clean-list {{ list-style: none; margin-top: 10px; }}
.clean-list li {{
  font-size: 12.3px;
  line-height: 1.7;
  padding: 9px 0 9px 22px;
  border-bottom: 1px solid var(--line);
  position: relative;
}}

.page-dark .clean-list li,
.page-crimson .clean-list li {{
  border-bottom-color: rgba(250, 248, 245, 0.16);
  color: rgba(250, 248, 245, 0.9);
}}

.clean-list li::before {{
  content: "";
  position: absolute;
  width: 7px;
  height: 7px;
  background: var(--maxwell-gold);
  left: 2px;
  top: 16px;
  transform: skew(-22deg);
}}

/* CHAPTER 04: LOGO & HERALDIC SHIELD */
.logo-hero-stage {{
  background: var(--maxwell-ivory);
  border: 1px solid var(--line);
  padding: 32px 36px;
  display: grid;
  grid-template-columns: 1.05fr 1.15fr;
  gap: 30px;
  align-items: center;
  margin-top: 24px;
  position: relative;
}}

.logo-hero-stage::after {{
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  width: 8px;
  height: 100%;
  background: var(--maxwell-crimson);
}}

.logo-hero-svg {{ width: 100%; max-width: 310px; margin: 0 auto; }}
.anatomy-list {{ display: grid; gap: 12px; }}
.anatomy-row {{ display: grid; grid-template-columns: 28px 1fr; gap: 12px; align-items: start; }}
.anatomy-dot {{
  width: 24px;
  height: 24px;
  background: var(--maxwell-navy);
  color: var(--maxwell-gold);
  font-family: var(--display);
  font-size: 11px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: skew(-15deg);
}}
.anatomy-dot span {{ transform: skew(15deg); }}

.logo-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 24px; }}
.logo-card {{ break-inside: avoid; }}
.logo-stage {{
  height: 210px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px;
  border: 1px solid var(--line);
}}
.logo-stage svg {{ width: 82%; max-height: 150px; height: auto; }}
.logo-caption {{ padding: 11px 2px 6px; }}
.logo-caption > strong {{
  display: block;
  font-family: var(--display);
  font-size: 13px;
  color: var(--maxwell-navy);
  margin-bottom: 4px;
}}
.logo-caption p {{ font-size: 11.2px; line-height: 1.6; color: var(--ink-muted); }}

.emblem-pair {{ display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 24px; }}
.emblem-stage {{
  height: 225px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px;
  border: 1px solid var(--line);
}}
.emblem-stage svg {{ height: 158px; width: auto; }}

.seal-circle {{
  width: 158px;
  height: 158px;
  border-radius: 50%;
  border: 3px solid var(--maxwell-gold);
  background: var(--maxwell-navy);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-shadow: inset 0 0 0 4px var(--maxwell-crimson);
}}
.seal-circle svg {{ height: 92px; width: auto; }}
.seal-circle span {{
  font-family: var(--display);
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 1.8px;
  color: var(--maxwell-gold);
  margin-top: 6px;
  text-transform: uppercase;
}}

/* CLEARSPACE 1X */
.clearspace-box {{
  background: var(--maxwell-ivory);
  border: 1px solid var(--line);
  padding: 34px 28px;
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
}}
.clearspace-outer {{
  position: relative;
  border: 1.5px dashed var(--maxwell-crimson);
  padding: 44px 62px;
  background: repeating-linear-gradient(
    -45deg,
    rgba(217, 155, 38, 0.12),
    rgba(217, 155, 38, 0.12) 6px,
    transparent 6px,
    transparent 12px
  );
}}
.clearspace-inner {{
  background: var(--white);
  border: 1.5px solid var(--maxwell-gold);
  padding: 22px 34px;
  display: flex;
  align-items: center;
  justify-content: center;
}}
.clearspace-inner svg {{ width: 255px; height: auto; }}
.cs-tag {{
  position: absolute;
  font-family: var(--display);
  font-size: 10px;
  font-weight: 800;
  background: var(--maxwell-navy);
  color: var(--maxwell-gold);
  padding: 3px 8px;
  letter-spacing: 1px;
}}
.cs-top {{ top: 12px; left: 50%; transform: translateX(-50%); }}
.cs-bottom {{ bottom: 12px; left: 50%; transform: translateX(-50%); }}
.cs-left {{ left: 10px; top: 50%; transform: translateY(-50%); }}
.cs-right {{ right: 10px; top: 50%; transform: translateY(-50%); }}

/* CHAPTER 05: COLOR SYSTEM */
.palette-grid {{ display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-top: 22px; }}
.swatch-card {{ border: 1px solid var(--line); background: var(--white); overflow: hidden; }}
.swatch {{ height: 108px; position: relative; }}
.swatch-pct {{
  position: absolute;
  right: 8px;
  bottom: 8px;
  font-family: var(--display);
  font-size: 9.5px;
  font-weight: 800;
  padding: 2px 6px;
  background: rgba(14, 25, 46, 0.28);
  color: var(--white);
}}
.swatch-light .swatch-pct {{ background: rgba(22, 38, 68, 0.12); color: var(--maxwell-navy); }}
.swatch-data {{ padding: 11px 9px; }}
.swatch-data strong {{ display: block; font-family: var(--display); font-size: 11px; color: var(--maxwell-navy); margin-bottom: 5px; }}
.swatch-data code {{ display: block; font-family: var(--body); font-size: 9.4px; line-height: 1.55; color: var(--ink-muted); }}

.color-bar {{
  display: flex;
  height: 36px;
  margin-top: 14px;
  border: 1px solid var(--line);
  overflow: hidden;
}}
.color-bar span {{ display: flex; align-items: center; justify-content: center; font-family: var(--display); font-size: 10px; font-weight: 800; }}
.contrast-grid {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 14px; }}
.contrast-chip {{ padding: 9px 11px; border-radius: 2px; font-family: var(--display); font-size: 9.8px; font-weight: 700; display: flex; justify-content: space-between; align-items: center; }}

/* CHAPTER 06: TYPOGRAPHY (3 FAMILIES) */
.type-card {{
  background: var(--maxwell-ivory);
  border: 1px solid var(--line);
  border-top: 3px solid var(--maxwell-gold);
  padding: 18px 18px;
}}
.type-family {{ font-size: 30px; line-height: 1.08; margin-top: 6px; color: var(--maxwell-navy); }}
.type-alphabet {{ font-size: 11.2px; line-height: 1.7; margin-top: 10px; color: var(--maxwell-slate); word-break: break-word; }}
.type-weights {{ display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }}
.weight-pill {{ font-size: 9.5px; padding: 3px 7px; background: var(--white); border: 1px solid var(--line); color: var(--maxwell-navy); }}

.hierarchy-table {{ margin-top: 20px; border-top: 2px solid var(--maxwell-navy); }}
.hierarchy-row {{
  display: grid;
  grid-template-columns: 140px 1fr 185px;
  gap: 14px;
  align-items: center;
  padding: 11px 0;
  border-bottom: 1px solid var(--line);
}}
.hierarchy-label {{ font-family: var(--display); font-size: 9.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.3px; color: var(--maxwell-crimson); }}
.hierarchy-spec {{ font-size: 10px; color: var(--ink-muted); text-align: right; }}

/* CHAPTER 07: GRAPHIC SYSTEM */
.graphic-demo {{
  height: 185px;
  background: var(--maxwell-navy);
  position: relative;
  overflow: hidden;
  border: 1px solid var(--maxwell-navy);
}}
.diagonal {{ position: absolute; width: 72px; height: 290px; top: -48px; transform: skew(-25deg); }}
.diagonal.d1 {{ left: 12%; background: var(--maxwell-crimson); width: 106px; }}
.diagonal.d2 {{ left: 46%; background: var(--maxwell-gold); width: 62px; }}
.diagonal.d3 {{ left: 72%; background: rgba(250, 248, 245, 0.16); width: 42px; }}
.graphic-label {{
  position: absolute;
  left: 20px;
  bottom: 16px;
  color: var(--white);
  z-index: 2;
  font-family: var(--display);
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 1.4px;
}}

.pattern-maxwell {{
  height: 185px;
  background-color: var(--maxwell-ivory);
  background-image:
    linear-gradient(135deg, transparent 47%, rgba(22, 38, 68, 0.1) 48%, rgba(22, 38, 68, 0.1) 51%, transparent 52%),
    linear-gradient(45deg, transparent 47%, rgba(140, 29, 47, 0.2) 48%, rgba(140, 29, 47, 0.2) 51%, transparent 52%);
  background-size: 36px 36px;
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
}}
.pattern-badge {{
  background: rgba(250, 248, 245, 0.95);
  border: 1.5px solid var(--maxwell-gold);
  padding: 11px 20px;
  font-family: var(--display);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--maxwell-navy);
  text-transform: uppercase;
}}

.photo-editorial-sample {{
  margin-top: 10px;
  border: 1px solid var(--line);
  border-top: 3px solid var(--maxwell-gold);
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(14, 25, 46, 0.1);
}}
.photo-editorial-sample img {{ width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }}

.icon-grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; }}
.icon-tile {{
  background: var(--white);
  border: 1px solid var(--line);
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
}}
.icon-tile span {{ font-family: var(--display); font-size: 8.8px; font-weight: 800; letter-spacing: 0.6px; color: var(--maxwell-navy); text-transform: uppercase; }}

/* CHAPTER 08: PHOTOREALISTIC MOCKUP FRAMES */
.photo-hero-frame {{
  margin-top: 18px;
  border: 1px solid var(--line);
  background: var(--maxwell-ivory);
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(14, 25, 46, 0.1);
  position: relative;
}}
.photo-hero-frame::before {{
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, var(--maxwell-navy) 0%, var(--maxwell-crimson) 72%, var(--maxwell-gold) 72%, var(--maxwell-gold) 100%);
  z-index: 2;
}}
.photo-hero-frame img {{ width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }}

.photo-grid-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }}
.photo-card {{ break-inside: avoid; }}
.photo-card-frame {{
  border: 1px solid var(--line);
  background: var(--white);
  overflow: hidden;
  box-shadow: 0 10px 24px rgba(14, 25, 46, 0.08);
}}
.photo-card-frame img {{ width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }}

.mockup-info {{ padding: 9px 2px 4px; }}
.mockup-info strong {{ display: block; font-family: var(--display); font-size: 12.2px; color: var(--maxwell-navy); }}
.mockup-info p {{ font-size: 10.8px; line-height: 1.55; color: var(--ink-muted); margin-top: 3px; }}

/* Social Media Showcase Strip */
.digital-bottom-grid {{ display: grid; grid-template-columns: 1.12fr 0.88fr; gap: 20px; margin-top: 12px; align-items: center; }}
.mockup-stage {{
  background: var(--maxwell-ivory);
  border: 1px solid var(--line);
  min-height: 192px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}}
.m-social-pair {{ display: flex; align-items: flex-end; gap: 14px; }}
.m-ig-square {{
  width: 146px;
  height: 146px;
  background: var(--maxwell-navy);
  color: var(--white);
  padding: 12px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 22px rgba(14, 25, 46, 0.22);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.m-ig-square::after {{
  content: "";
  position: absolute;
  right: -14px;
  bottom: 0;
  width: 38px;
  height: 100%;
  background: var(--maxwell-crimson);
  border-left: 3px solid var(--maxwell-gold);
  transform: skew(-18deg);
}}
.m-ig-vert {{
  width: 118px;
  height: 172px;
  background: var(--white);
  color: var(--maxwell-navy);
  padding: 10px;
  border-top: 5px solid var(--maxwell-crimson);
  border-bottom: 5px solid var(--maxwell-gold);
  box-shadow: 0 10px 22px rgba(14, 25, 46, 0.16);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}

/* CHAPTER 09: DO & DON'T */
.dodont-grid {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 20px; }}
.dodont-card {{ background: var(--white); border: 1px solid var(--line); overflow: hidden; }}
.dodont-stage {{
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  position: relative;
  overflow: hidden;
}}
.dodont-stage svg {{ width: 92%; max-height: 92px; height: auto; }}
.dodont-strike::after {{
  content: "";
  position: absolute;
  width: 145%;
  height: 2.5px;
  background: rgba(185, 28, 28, 0.8);
  transform: rotate(-26deg);
}}
.dodont-badge {{
  font-family: var(--display);
  font-size: 8.8px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 5px 10px;
}}
.badge-do {{ background: var(--maxwell-navy); color: var(--maxwell-gold); }}
.badge-dont {{ background: var(--danger); color: var(--white); }}
.dodont-note {{ padding: 10px; font-size: 10.4px; line-height: 1.5; color: var(--ink-muted); }}

/* CHAPTER 10: CONTACT & AUTHORITIES */
.contact-item {{
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 11px;
  align-items: start;
  padding: 8px 0;
  border-bottom: 1px solid rgba(250, 248, 245, 0.15);
}}
.contact-item:last-child {{ border-bottom: none; }}
.contact-item small {{
  display: block;
  font-family: var(--display);
  font-size: 8.2px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--maxwell-gold);
  margin-bottom: 2px;
}}
.contact-item strong {{ font-family: var(--body); font-size: 12.2px; font-weight: 600; color: var(--white); line-height: 1.45; display: block; }}

/* CLOSING PAGE */
.closing {{
  min-height: 760px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--maxwell-navy);
  color: var(--white);
  position: relative;
  overflow: hidden;
}}
.closing::before {{
  content: "";
  position: absolute;
  width: 50%;
  height: 120%;
  right: -22%;
  top: -10%;
  background: var(--maxwell-crimson);
  border-left: 3px solid rgba(217, 155, 38, 0.5);
  transform: skew(-25deg);
  opacity: 0.88;
}}
.closing::after {{
  content: "";
  position: absolute;
  width: 46%;
  height: 16px;
  bottom: 0;
  left: 0;
  background: var(--maxwell-gold);
  transform: skew(-35deg) translateX(-16px);
}}
.closing-inner {{ position: relative; z-index: 2; }}
.closing-logo {{ width: 270px; margin-bottom: 34px; }}
.closing-logo svg {{ width: 100%; height: auto; }}
.closing h2 {{ max-width: 680px; color: var(--white); font-size: clamp(38px, 5.5vw, 62px); }}
.closing h2 span {{ color: var(--maxwell-gold); }}
.footer-note {{
  font-family: var(--display);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.2px;
  margin-top: 44px;
  color: #F4D58D;
  text-transform: uppercase;
}}

/* RESPONSIVE MOBILE (SCREEN ONLY) */
@media screen and (max-width: 760px) {{
  html, body {{ overflow-x: hidden; max-width: 100vw; }}
  .manual {{ width: 100%; overflow-x: hidden; }}
  .screen-bar {{ bottom: 10px; right: 10px; left: 10px; justify-content: center; gap: 2px; padding: 5px 6px; }}
  .screen-bar a, .screen-bar button {{ font-size: 8.5px; padding: 5px 7px; letter-spacing: 0.5px; }}
  .page {{ padding: 52px 6% 84px; min-height: auto; }}
  .cover {{ min-height: 640px; padding: 34px 6% 42px; }}
  .cover-top, .cover-bottom {{ flex-direction: column; align-items: flex-start; gap: 6px; }}
  .cover-logo-wrap {{ width: 230px; }}
  .cover-title {{ font-size: 40px; }}
  .toc-grid, .two-col, .three-col, .four-col, .five-col,
  .logo-grid, .emblem-pair, .photo-grid-2, .digital-bottom-grid,
  .logo-hero-stage, .dodont-grid, .contrast-grid {{ grid-template-columns: 1fr; }}
  .palette-grid {{ grid-template-columns: repeat(2, 1fr); }}
  .hierarchy-row {{ grid-template-columns: 1fr; gap: 4px; }}
  .hierarchy-spec {{ text-align: left; }}
  .clearspace-outer {{ padding: 28px 20px; }}
  .clearspace-inner svg {{ width: 185px; }}
  .chapter {{ min-height: 290px; padding: 52px 6%; }}
}}

/* PRECISION A4 PRINT & PDF EXPORT */
@page {{
  size: A4 portrait;
  margin: 0;
}}

@media print {{
  html, body {{
    background: var(--white) !important;
    margin: 0 !important;
    padding: 0 !important;
    width: 210mm;
  }}
  .screen-bar {{ display: none !important; }}
  .manual {{ width: 210mm !important; max-width: 210mm !important; margin: 0 !important; box-shadow: none !important; }}

  .cover, .chapter, .page {{
    width: 210mm !important;
    height: 297mm !important;
    min-height: 297mm !important;
    max-height: 297mm !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    break-after: page !important;
    page-break-after: always !important;
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
  }}

  .closing {{ break-after: auto !important; page-break-after: auto !important; }}
  .cover {{ padding: 18mm 17mm 16mm !important; }}
  .cover-logo-wrap {{ width: 265px !important; margin-bottom: 30px !important; }}
  .cover-title {{ font-size: 62px !important; }}
  .chapter {{ padding: 24mm 17mm 28mm !important; }}
  .chapter-number {{ font-size: 142px !important; }}
  .chapter h2 {{ font-size: 42px !important; }}
  .page {{ padding: 15.5mm 15.5mm 18mm !important; }}
  .page-number {{ right: 15mm !important; bottom: 9mm !important; }}
  .page-running-brand {{ left: 15.5mm !important; bottom: 10.5mm !important; }}

  h2 {{ font-size: 37px !important; }}
  .lead {{ font-size: 13.8px !important; line-height: 1.7 !important; margin-top: 12px !important; }}
  .body-copy {{ font-size: 11.8px !important; line-height: 1.7 !important; }}
  .rule {{ margin: 16px 0 !important; }}
  .two-col {{ gap: 26px !important; }}
  .three-col {{ gap: 14px !important; }}
  .dark-panel, .gold-panel {{ padding: 22px !important; }}
  .toc-grid {{ margin-top: 22px !important; gap: 0 32px !important; }}
  .toc-item {{ padding: 12.5px 4px !important; }}
  .logo-stage {{ height: 186px !important; padding: 20px !important; }}
  .emblem-stage {{ height: 192px !important; }}
  .emblem-stage svg {{ height: 134px !important; }}
  .clearspace-box {{ padding: 22px 18px !important; margin-top: 16px !important; }}
  .clearspace-outer {{ padding: 34px 48px !important; }}
  .clearspace-inner svg {{ width: 220px !important; }}
  .swatch {{ height: 88px !important; }}
  .swatch-data {{ padding: 9px 7px !important; }}
  .swatch-data strong {{ font-size: 10px !important; }}
  .swatch-data code {{ font-size: 8.5px !important; }}
  .type-card {{ padding: 14px 14px !important; }}
  .type-family {{ font-size: 25px !important; }}
  .hierarchy-row {{ grid-template-columns: 118px 1fr 182px !important; padding: 9.5px 0 !important; }}
  .graphic-demo, .pattern-maxwell {{ height: 150px !important; }}
  .photo-hero-frame {{ margin-top: 14px !important; }}
  .photo-hero-frame img {{ max-height: 362px !important; }}
  .photo-grid-2 {{ gap: 16px !important; margin-top: 16px !important; }}
  .photo-card-frame img {{ max-height: 234px !important; }}
  .photo-editorial-sample img {{ max-height: 166px !important; }}
  .dodont-grid {{ gap: 10px !important; }}
  .dodont-stage {{ height: 124px !important; }}
  .logo-card, .info-block, .swatch-card, .dodont-card, .card-editorial, .photo-card {{
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }}
}}
</style>
</head>
<body>

{svg_sprite}

<!-- SCREEN NAVIGATION UTILITY -->
<nav class="screen-bar" aria-label="Navegación rápida del manual">
  <a href="#portada">Portada</a>
  <a href="#indice">Índice</a>
  <a href="#gobernanza">Contacto</a>
  <button type="button" class="print-btn" onclick="window.print()">Imprimir / PDF</button>
</nav>

<div class="manual">

<!-- ========================================================= -->
<!-- PORTADA (COVER)                                           -->
<!-- ========================================================= -->
<section class="cover" id="portada">
  <div class="cover-accent-line" aria-hidden="true"></div>

  <div class="cover-top">
    <span class="cover-index">COLEGIO JOHN C. MAXWELL / BRAND BOOK</span>
    <span class="cover-index">IDENTITY SYSTEM · 01</span>
  </div>

  <div class="cover-center">
    <div class="cover-logo-wrap">
      <svg viewBox="0 0 981 535" role="img" aria-label="Logotipo oficial Colegio John C. Maxwell">
        <use href="#maxwell-logo-negative"></use>
      </svg>
    </div>

    <h1 class="cover-title">
      Manual de<br>
      Identidad<br>
      <span>Institucional.</span>
    </h1>

    <p class="cover-subtitle">Formando Líderes Para El Futuro · Versión 1.0 · 2026</p>
    <p class="cover-motto">
      Primera institución educativa de Sucre que forma líderes, combinando excelencia académica
      con nuestro programa de liderazgo positivo y neurooratoria.
    </p>
  </div>

  <div class="cover-bottom">
    <span>UNIDAD EDUCATIVA COLEGIO JOHN C. MAXWELL · SUCRE, BOLIVIA</span>
    <span>VERSIÓN 1.0 · 2026</span>
  </div>
</section>

<!-- ========================================================= -->
<!-- PAGE 01: PRESENTACIÓN                                     -->
<!-- ========================================================= -->
<section class="page page-light" id="presentacion">
  <div class="section-kicker">Colegio John C. Maxwell · Introducción</div>

  <h2>Una identidad.<br>Un legado de liderazgo.</h2>

  <p class="lead">
    El <strong>Colegio John C. Maxwell</strong> es la primera institución educativa de Sucre que forma líderes
    para el futuro, integrando una sólida exigencia académica con formación en valores éticos,
    liderazgo positivo y neurooratoria desde los niveles Inicial, Primaria y Secundaria.
  </p>

  <div class="rule"></div>

  <div class="two-col two-col-center">
    <div>
      <h3>¿Para qué existe este manual?</h3>
      <p class="body-copy" style="margin-top:14px">
        Este manual normativo consolida la arquitectura visual, verbal y gráfica de la institución.
        Establece criterios claros para aplicar nuestro escudo heráldico, la paleta carmesí, azul marino
        y dorado, y la jerarquía tipográfica en papelería oficial, certificados, uniformes, portal web,
        redes sociales y señalética del campus.
      </p>
      <p class="body-copy" style="margin-top:12px">
        Su aplicación disciplinada proyecta la autoridad académica, la calidez formativa y el prestigio
        que distingue a nuestra comunidad educativa en Sucre y Bolivia.
      </p>
    </div>

    <div class="dark-panel">
      <span class="eyebrow gold-text">Brand Principle</span>
      <h3 style="font-size:24px;line-height:1.34;margin-top:14px">
        Formamos estudiantes que lideran su vida con ética, voz propia y visión de futuro para transformar su entorno.
      </h3>
      <p style="font-size:11.5px;margin-top:16px;color:#F4D58D">
        Colegio John C. Maxwell · &ldquo;Formando Líderes Para El Futuro&rdquo;
      </p>
    </div>
  </div>

  <div class="rule"></div>

  <div class="three-col">
    <div class="info-block">
      <h4>Destinatarios</h4>
      <p>Dirección General, Dirección Académica, profesores guías, equipo de comunicación y proveedores externos.</p>
    </div>
    <div class="info-block">
      <h4>Ámbito de uso</h4>
      <p>Documentos institucionales, certificados de oratoria, indumentaria estudiantil, portal web y campus.</p>
    </div>
    <div class="info-block">
      <h4>Vigencia oficial</h4>
      <p>Versión 1.0 (2026) diseñada para acompañar el crecimiento institucional y Admisiones 2027.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · MANUAL DE IDENTIDAD</span>
  <span class="page-number">01</span>
</section>

<!-- ========================================================= -->
<!-- PAGE 02: CONTENIDO / ÍNDICE                               -->
<!-- ========================================================= -->
<section class="page page-white" id="indice">
  <div class="section-kicker">Navegación del documento</div>
  <h2>Contenido</h2>
  <p class="body-copy" style="margin-top:12px;max-width:650px">
    Diez capítulos estructurados para comprender, proyectar y resguardar la identidad institucional
    del Colegio John C. Maxwell en cada soporte impreso, textil, arquitectónico y digital.
  </p>

  <div class="toc-grid">
    <a class="toc-item" href="#fundamentos">
      <span class="toc-number">01</span>
      <span><strong>Fundamentos institucionales</strong><small>Identidad · misión · visión · 3 valores pilares</small></span>
    </a>

    <a class="toc-item" href="#propuesta">
      <span class="toc-number">02</span>
      <span><strong>Propuesta educativa y niveles</strong><small>Primaria · Secundaria · Liderazgo y Neurooratoria</small></span>
    </a>

    <a class="toc-item" href="#personalidad">
      <span class="toc-number">03</span>
      <span><strong>Personalidad, voz y tono</strong><small>Atributos · comunicación institucional, pedagógica y digital</small></span>
    </a>

    <a class="toc-item" href="#logotipo">
      <span class="toc-number">04</span>
      <span><strong>Identidad visual y escudo heráldico</strong><small>Anatomía · variantes · sello · área 1X y mínimos</small></span>
    </a>

    <a class="toc-item" href="#color">
      <span class="toc-number">05</span>
      <span><strong>Sistema cromático</strong><small>Carmesí · Azul Marino · Dorado · HEX/RGB/CMYK/Pantone</small></span>
    </a>

    <a class="toc-item" href="#tipografia">
      <span class="toc-number">06</span>
      <span><strong>Sistema tipográfico</strong><small>Playfair Display · Montserrat · Open Sans · jerarquía</small></span>
    </a>

    <a class="toc-item" href="#grafico">
      <span class="toc-number">07</span>
      <span><strong>Sistema gráfico, fotografía e iconografía</strong><small>Geometría heráldica · dirección fotográfica · íconos</small></span>
    </a>

    <a class="toc-item" href="#aplicaciones">
      <span class="toc-number">08</span>
      <span><strong>Aplicaciones de marca</strong><small>Papelería · uniformes · ecosistema digital · señalética</small></span>
    </a>

    <a class="toc-item" href="#normas">
      <span class="toc-number">09</span>
      <span><strong>Normas de uso y correcta aplicación</strong><small>Usos permitidos vs. incorrectos · lista de verificación</small></span>
    </a>

    <a class="toc-item" href="#gobernanza">
      <span class="toc-number">10</span>
      <span><strong>Gobernanza, autoridades y contacto</strong><small>Autoridades · Calle Arenales N° 210 · aprobación</small></span>
    </a>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · MANUAL DE IDENTIDAD</span>
  <span class="page-number">02</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 01: FUNDAMENTOS INSTITUCIONALES                  -->
<!-- ========================================================= -->
<section class="chapter" id="fundamentos">
  <span class="chapter-eyebrow">Capítulo Uno · Esencia y Propósito</span>
  <span class="chapter-number">01</span>
  <h2>Fundamentos institucionales</h2>
  <p class="chapter-desc">
    Identidad fundacional del Colegio John C. Maxwell en Sucre, su misión educativa,
    su visión de liderazgo transformador y los tres valores pilares que inspiran cada aula.
  </p>
</section>

<!-- PAGE 03 -->
<section class="page page-dark">
  <div class="section-kicker">01 · Identidad institucional</div>
  <h2>Formando Líderes<br>Para El Futuro<span class="gold-text">.</span></h2>

  <p class="lead">
    El <strong>Colegio John C. Maxwell</strong> es la <strong>primera institución educativa de Sucre que forma líderes</strong>,
    combinando excelencia académica con un programa estructurado de <strong>liderazgo y neurooratoria</strong>
    inspirado en principios universales de integridad, influencia positiva y servicio.
  </p>

  <p class="body-copy" style="margin-top:16px;max-width:720px">
    Desde nuestra sede en el corazón patrimonial de Sucre (Calle Arenales N° 210), acompañamos a niños
    y jóvenes a descubrir su voz, fortalecer su carácter y asumir con seguridad los desafíos académicos,
    sociales y profesionales del siglo XXI.
  </p>

  <div class="rule"></div>

  <div class="two-col">
    <div>
      <span class="eyebrow gold-text">Esencia Educativa</span>
      <h3 style="margin-top:12px">Liderazgo positivo y neurooratoria.</h3>
      <p class="body-copy" style="margin-top:10px">
        Entendemos el liderazgo como servicio, criterio propio y capacidad de comunicar ideas con
        claridad y empatía. Cada estudiante ejercita la expresión oral, la escucha activa y la toma de decisiones éticas.
      </p>
    </div>

    <div>
      <span class="eyebrow gold-text">Diferencial en Sucre</span>
      <h3 style="margin-top:12px">Exigencia con acompañamiento cercano.</h3>
      <p class="body-copy" style="margin-top:10px">
        Unimos metodologías innovadoras, docentes guías altamente capacitados y proyectos culturales,
        científicos y de proyección social para formar ciudadanos preparados para destacar en Bolivia y el mundo.
      </p>
    </div>
  </div>

  <div class="rule"></div>

  <div>
    <span class="tag">Liderazgo con Valores</span>
    <span class="tag">Neurooratoria</span>
    <span class="tag">Excelencia Académica</span>
    <span class="tag tag-crimson">Sucre · Bolivia</span>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 01</span>
  <span class="page-number">03</span>
</section>

<!-- PAGE 04 -->
<section class="page page-light">
  <div class="section-kicker">01 · Misión, visión y valores pilares</div>

  <div class="two-col two-col-center">
    <div>
      <h2>Misión</h2>
      <p class="body-copy" style="margin-top:14px">
        Formar estudiantes íntegros y comprometidos con la sociedad, fomentando habilidades de
        liderazgo positivo basado en valores éticos y responsabilidad social, mediante una educación
        innovadora y personalizada que impulse su potencial académico y humano.
      </p>
    </div>

    <div class="gold-panel">
      <span class="eyebrow" style="color:var(--maxwell-navy)">Visión Institucional</span>
      <h3 style="font-size:23px;line-height:1.34;margin-top:14px">
        Ser una institución educativa de referencia nacional e internacional, reconocida por la
        formación de líderes transformadores que impulsen un cambio positivo en la sociedad.
      </h3>
    </div>
  </div>

  <div class="rule"></div>
  <h3>Tres valores pilares</h3>
  <p class="body-copy" style="margin-top:6px;max-width:680px">
    Inspirados en los principios de John C. Maxwell, nuestra cultura escolar se sostiene sobre tres pilares
    inseparables que también orientan nuestra codificación cromática institucional:
  </p>

  <div class="three-col" style="margin-top:18px">
    <div class="pillar-card" style="background:var(--maxwell-crimson)">
      <span class="eyebrow" style="color:#F7D794;font-size:9px">Pilar 01 · Carmesí</span>
      <h4 style="margin-top:10px">Formación Integral</h4>
      <p>Desarrollamos habilidades académicas, emocionales, expresivas y sociales para la vida, cultivando equilibrio y propósito.</p>
    </div>

    <div class="pillar-card" style="background:var(--maxwell-navy)">
      <span class="eyebrow" style="color:var(--maxwell-gold);font-size:9px">Pilar 02 · Azul Marino</span>
      <h4 style="margin-top:10px">Liderazgo con Valores</h4>
      <p>Inspiramos a nuestros estudiantes a ser líderes con criterio ético, responsabilidad social, disciplina y compromiso comunitario.</p>
    </div>

    <div class="pillar-card" style="background:var(--maxwell-gold);color:var(--maxwell-navy)">
      <span class="eyebrow" style="color:var(--maxwell-crimson);font-size:9px">Pilar 03 · Dorado</span>
      <h4 style="margin-top:10px;color:var(--maxwell-navy)">Excelencia Académica</h4>
      <p style="color:#101E38">Currículo exigente con metodologías innovadoras, neurooratoria y docentes guías en capacitación constante.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 01</span>
  <span class="page-number">04</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 02: PROPUESTA EDUCATIVA Y NIVELES                -->
<!-- ========================================================= -->
<section class="chapter chapter-dark" id="propuesta">
  <span class="chapter-eyebrow">Capítulo Dos · Formación y Programas</span>
  <span class="chapter-number">02</span>
  <h2>Propuesta educativa y niveles</h2>
  <p class="chapter-desc">
    Estructura pedagógica de los niveles Primaria y Secundaria, programas insignia de liderazgo,
    neurooratoria, ciencia, arte y proyección social hacia Admisiones 2027.
  </p>
</section>

<!-- PAGE 05 -->
<section class="page page-white">
  <div class="section-kicker">02 · Niveles educativos</div>
  <h2>Dos etapas.<br>Una formación trascendente.</h2>

  <p class="lead">
    Acompañamos la trayectoria escolar completa con objetivos claros en cada etapa evolutiva,
    combinando solidez curricular, formación ética y desarrollo progresivo del liderazgo.
  </p>

  <div class="two-col" style="margin-top:24px;gap:24px">
    <div class="card-editorial" style="border-top:4px solid var(--maxwell-crimson)">
      <span class="eyebrow crimson-text">Nivel 01 · Bases para la vida</span>
      <h3 style="margin-top:8px;font-family:var(--serif);font-size:26px">Nivel Primaria</h3>
      <p class="body-copy" style="margin-top:8px">
        En Primaria acompañamos a cada niño en una etapa decisiva de descubrimiento, creando bases
        firmes en lectura, escritura, pensamiento lógico, creatividad e inglés en un entorno seguro y motivador.
      </p>
      <ul class="clean-list" style="margin-top:12px">
        <li><strong>Base académica sólida:</strong> comprensión lectora, producción escrita, matemática, ciencias e inglés con metodologías activas.</li>
        <li><strong>Formación en valores:</strong> respeto, disciplina, empatía y responsabilidad vividos en la convivencia diaria.</li>
        <li><strong>Acompañamiento personalizado:</strong> seguimiento cercano de cada estudiante para potenciar sus fortalezas.</li>
      </ul>
    </div>

    <div class="card-editorial" style="border-top:4px solid var(--maxwell-navy)">
      <span class="eyebrow" style="color:var(--maxwell-navy)">Nivel 02 · Proyección universitaria</span>
      <h3 style="margin-top:8px;font-family:var(--serif);font-size:26px">Nivel Secundaria</h3>
      <p class="body-copy" style="margin-top:8px">
        En Secundaria consolidamos el pensamiento analítico, la madurez personal, la expresión oral
        avanzada y el sentido de propósito en un entorno que reta a cada joven a crecer con excelencia.
      </p>
      <ul class="clean-list" style="margin-top:12px">
        <li><strong>Liderazgo y toma de decisiones:</strong> iniciativa, comunicación efectiva, neurooratoria y conducción de equipos.</li>
        <li><strong>Exigencia académica con acompañamiento:</strong> rigor científico y humanístico respaldado por profesores guías.</li>
        <li><strong>Visión de futuro:</strong> orientación vocacional y preparación sólida hacia la universidad y la vida profesional.</li>
      </ul>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 02</span>
  <span class="page-number">05</span>
</section>

<!-- PAGE 06 -->
<section class="page page-crimson">
  <div class="section-kicker">02 · Programas destacados</div>
  <h2>Liderazgo que<br>se vive en acción<span class="gold-text">.</span></h2>

  <p class="body-copy" style="margin-top:10px;max-width:660px">
    Seis programas y ejes institucionales potencian la formación curricular del Colegio John C. Maxwell
    y proyectan el talento estudiantil ante toda la ciudad de Sucre.
  </p>

  <div class="three-col" style="margin-top:22px">
    <div class="info-block">
      <h3 class="gold-text">01</h3>
      <h4>Programa de Liderazgo y Neurooratoria</h4>
      <p>Formación sistemática en seguridad escénica, comunicación persuasiva, inteligencia emocional y liderazgo positivo.</p>
    </div>
    <div class="info-block">
      <h3 class="gold-text">02</h3>
      <h4>Club de Oratoria</h4>
      <p>Espacio permanente de debate, discurso argumentativo y concursos intercolegiales que fortalece la voz estudiantil.</p>
    </div>
    <div class="info-block">
      <h3 class="gold-text">03</h3>
      <h4>Feria de Ciencias</h4>
      <p>Investigación aplicada, experimentación creativa y divulgación científica liderada por estudiantes de Primaria y Secundaria.</p>
    </div>
    <div class="info-block">
      <h3 class="gold-text">04</h3>
      <h4>Exposición de Artes Plásticas</h4>
      <p>Fomento a la sensibilidad estética, expresión visual y talento creativo a través de muestras abiertas a las familias.</p>
    </div>
    <div class="info-block">
      <h3 class="gold-text">05</h3>
      <h4>Proyección Social Institucional</h4>
      <p>Iniciativas solidarias y proyectos comunitarios (como <em>AYNI</em>) que traducen los valores éticos en servicio real.</p>
    </div>
    <div class="info-block">
      <h3 class="gold-text">06</h3>
      <h4>Admisiones 2027</h4>
      <p>Preinscripción personalizada, entrevistas familiares y visitas guiadas al campus para nuevas familias Maxwell.</p>
    </div>
  </div>

  <div class="rule"></div>

  <div class="gold-panel">
    <span class="eyebrow" style="color:var(--maxwell-crimson)">Propuesta de valor Maxwell</span>
    <h3 style="font-size:21px;line-height:1.35;margin-top:8px">
      Inspirados en los principios de John C. Maxwell, formamos estudiantes capaces de liderar su propia vida,
      comunicar con convicción y transformar positivamente su comunidad.
    </h3>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 02</span>
  <span class="page-number">06</span>
</section>

<!-- PAGE 07 -->
<section class="page page-light">
  <div class="section-kicker">02 · Posicionamiento institucional</div>
  <h2>Referente en formación<br>de líderes.</h2>

  <p class="lead">
    El Colegio John C. Maxwell se posiciona en Sucre como una institución educativa pionera que integra
    tradición académica, formación en liderazgo y comunicación de alto nivel, construyendo confianza
    genuina con cada familia.
  </p>

  <div class="rule"></div>

  <div class="three-col">
    <div class="info-block">
      <span class="metric">01</span>
      <h4>Inspirar</h4>
      <p>Despertar en cada estudiante el propósito personal, el respeto ético y la confianza en sus capacidades.</p>
    </div>
    <div class="info-block">
      <span class="metric">02</span>
      <h4>Formar</h4>
      <p>Consolidar competencias académicas, pensamiento analítico, neurooratoria y hábitos de excelencia diaria.</p>
    </div>
    <div class="info-block">
      <span class="metric">03</span>
      <h4>Liderar</h4>
      <p>Proyectar jóvenes capaces de tomar decisiones con criterio y generar impacto positivo en Sucre y el país.</p>
    </div>
  </div>

  <div class="rule"></div>

  <div class="dark-panel">
    <span class="eyebrow gold-text">Claves del posicionamiento institucional</span>
    <div class="four-col" style="margin-top:18px">
      <div>
        <span class="metric" style="font-size:26px;color:var(--maxwell-gold)">1.ª en Sucre</span>
        <p style="font-size:11px">Institución pionera en liderazgo escolar y neurooratoria.</p>
      </div>
      <div>
        <span class="metric" style="font-size:26px;color:var(--maxwell-gold)">3 Pilares</span>
        <p style="font-size:11px">Formación Integral, Liderazgo con Valores y Excelencia.</p>
      </div>
      <div>
        <span class="metric" style="font-size:26px;color:var(--maxwell-gold)">2 Niveles</span>
        <p style="font-size:11px">Continuidad formativa en Primaria y Secundaria.</p>
      </div>
      <div>
        <span class="metric" style="font-size:26px;color:var(--maxwell-gold)">2027</span>
        <p style="font-size:11px">Convocatoria de Admisiones y proyección institucional.</p>
      </div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 02</span>
  <span class="page-number">07</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 03: PERSONALIDAD, VOZ Y TONO                     -->
<!-- ========================================================= -->
<section class="chapter" id="personalidad">
  <span class="chapter-eyebrow">Capítulo Tres · Identidad Verbal</span>
  <span class="chapter-number">03</span>
  <h2>Personalidad, voz y tono</h2>
  <p class="chapter-desc">
    Carácter comunicativo del Colegio John C. Maxwell, atributos esenciales de marca y modulación
    del mensaje en ámbitos institucionales, pedagógicos y digitales.
  </p>
</section>

<!-- PAGE 08 -->
<section class="page page-dark">
  <div class="section-kicker">03 · Personalidad de marca</div>
  <h2>Inspiradora.<br>Académica.<br><span class="gold-text">Formadora de Líderes.</span></h2>

  <p class="lead">
    La personalidad del Colegio John C. Maxwell combina la solemnidad y credibilidad de una casa
    de estudios exigente con la energía inspiradora, la ética firme y el trato cercano hacia cada familia.
  </p>

  <div class="rule"></div>

  <div>
    <span class="tag">Inspiradora</span>
    <span class="tag">Académica</span>
    <span class="tag">Ética</span>
    <span class="tag">Formadora de Líderes</span>
    <span class="tag">Cercana</span>
  </div>

  <div class="rule"></div>

  <div class="two-col">
    <div>
      <h3>Debe transmitir</h3>
      <ul class="clean-list">
        <li>Visión de futuro, superación personal y liderazgo con propósito.</li>
        <li>Seriedad académica, orden institucional y respeto por la persona.</li>
        <li>Cercanía real de autoridades y profesores guías con las familias.</li>
        <li>Orgullo por la expresión oral, la creatividad científica y el servicio social.</li>
      </ul>
    </div>
    <div>
      <h3>Debe evitar</h3>
      <ul class="clean-list">
        <li>Discursos vacíos, arrogancia o tono autoritario distante.</li>
        <li>Informalidad desordenada, errores ortográficos o jergas pasajeras.</li>
        <li>Promesas comerciales ajenas a la ética pedagógica de la institución.</li>
        <li>Mensajes dispersos que debiliten el lema oficial de liderazgo.</li>
      </ul>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 03</span>
  <span class="page-number">08</span>
</section>

<!-- PAGE 09 -->
<section class="page page-light">
  <div class="section-kicker">03 · Guía de comunicación y tono</div>
  <h2>Una voz que inspira<br>confianza y acción.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:680px">
    Cada punto de contacto adapta el registro verbal al público destinatario, preservando siempre
    la claridad, el respeto y la vocación formativa del Colegio John C. Maxwell.
  </p>

  <div class="three-col" style="margin-top:22px">
    <div class="card-editorial" style="border-top-color:var(--maxwell-navy)">
      <span class="eyebrow" style="color:var(--maxwell-gold)">Registro 01</span>
      <h4 style="margin-top:8px;font-size:15px;color:var(--maxwell-navy)">Comunicación Institucional</h4>
      <p class="body-copy" style="margin-top:8px;font-size:11.8px">
        <strong>Solemne, clara y estructurada.</strong> Para circulares oficiales, resoluciones de
        Dirección General, certificados de liderazgo, actos cívicos y convenios interinstitucionales.
      </p>
    </div>

    <div class="card-editorial" style="border-top-color:var(--maxwell-crimson)">
      <span class="eyebrow" style="color:var(--maxwell-gold)">Registro 02</span>
      <h4 style="margin-top:8px;font-size:15px;color:var(--maxwell-navy)">Comunicación Pedagógica</h4>
      <p class="body-copy" style="margin-top:8px;font-size:11.8px">
        <strong>Constructiva, cercana y orientadora.</strong> Para informes de profesores guías,
        retroalimentación de Club de Oratoria, acompañamiento familiar y seguimiento académico.
      </p>
    </div>

    <div class="card-editorial" style="border-top-color:var(--maxwell-gold)">
      <span class="eyebrow" style="color:var(--maxwell-gold)">Registro 03</span>
      <h4 style="margin-top:8px;font-size:15px;color:var(--maxwell-navy)">Comunicación Digital</h4>
      <p class="body-copy" style="margin-top:8px;font-size:11.8px">
        <strong>Inspiradora, ágil y testimonial.</strong> Para <code>colegiojohnmaxwell.com</code>,
        Instagram, Facebook, TikTok y YouTube, celebrando logros reales y convocatorias de Admisiones 2027.
      </p>
    </div>
  </div>

  <div class="dark-panel" style="margin-top:26px">
    <span class="eyebrow gold-text">Lema oficial y principio de redacción</span>
    <h3 style="font-size:26px;line-height:1.3;margin-top:12px">
      &ldquo;El liderazgo trata de aportar valor a las personas, no sobre controlarlas.&rdquo;
      <span class="gold-text">Formando Líderes Para El Futuro.</span>
    </h3>
    <p style="font-size:11.5px;margin-top:12px;opacity:0.84">
      El lema oficial <em>Formando Líderes Para El Futuro</em> debe escribirse siempre respetando ortografía y tildes exactas en todo material oficial.
    </p>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 03</span>
  <span class="page-number">09</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 04: IDENTIDAD VISUAL Y ESCUDO HERÁLDICO          -->
<!-- ========================================================= -->
<section class="chapter chapter-dark" id="logotipo">
  <span class="chapter-eyebrow">Capítulo Cuatro · Heráldica e Identidad</span>
  <span class="chapter-number">04</span>
  <h2>Identidad visual y escudo heráldico</h2>
  <p class="chapter-desc">
    Anatomía del escudo heráldico del Colegio John C. Maxwell, versiones oficiales cromáticas y
    monocromáticas, uso del escudo independiente, área de seguridad 1X y tamaños mínimos.
  </p>
</section>

<!-- PAGE 10 -->
<section class="page page-white">
  <div class="section-kicker">04 · Logotipo oficial y anatomía heráldica</div>
  <h2>Un escudo de<br>visión y liderazgo.</h2>

  <p class="lead">
    El identificador oficial del Colegio John C. Maxwell combina un escudo heráldico contemporáneo
    con un bloque tipográfico serif de alta autoridad académica, sintetizando tradición, conocimiento y ascenso.
  </p>

  <div class="logo-hero-stage">
    <div class="logo-hero-svg">
      <svg viewBox="0 0 981 535" role="img" aria-label="Logotipo principal Colegio John C. Maxwell">
        <use href="#maxwell-logo-color"></use>
      </svg>
    </div>

    <div class="anatomy-list">
      <div class="anatomy-row">
        <div class="anatomy-dot"><span>1</span></div>
        <div>
          <h4 style="color:var(--maxwell-navy)">Corona de liderazgo y partición heráldica</h4>
          <p class="body-copy" style="font-size:11.2px;line-height:1.58">
            Campo dividido entre Azul Marino (<code>#162644</code>) y Carmesí (<code>#8C1D2F</code>), coronado
            por tres siluetas humanas con brazos elevados que representan comunidad, servicio y guía.
          </p>
        </div>
      </div>

      <div class="anatomy-row">
        <div class="anatomy-dot"><span>2</span></div>
        <div>
          <h4 style="color:var(--maxwell-navy)">Libro abierto en Dorado Liderazgo</h4>
          <p class="body-copy" style="font-size:11.2px;line-height:1.58">
            Dos pliegos curvos en Dorado (<code>#D99B26</code>) al centro del blasón simbolizan la
            excelencia académica, la sabiduría y el aprendizaje continuo.
          </p>
        </div>
      </div>

      <div class="anatomy-row">
        <div class="anatomy-dot"><span>3</span></div>
        <div>
          <h4 style="color:var(--maxwell-navy)">Flecha ascendente y estrella dorada</h4>
          <p class="body-copy" style="font-size:11.2px;line-height:1.58">
            Sobre el campo inferior carmesí, una flecha de impulso apunta en diagonal ascendente hacia
            una estrella de cinco puntas: visión de futuro, superación y liderazgo transformador.
          </p>
        </div>
      </div>

      <div class="anatomy-row">
        <div class="anatomy-dot"><span>4</span></div>
        <div>
          <h4 style="color:var(--maxwell-navy)">Bloque tipográfico institucional</h4>
          <p class="body-copy" style="font-size:11.2px;line-height:1.58">
            <em>COLEGIO / JOHN C. / MAXWELL</em> en serif clásica de alta legibilidad en Azul Marino,
            subrayado por un filete horizontal en Carmesí Institucional.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div class="two-col" style="margin-top:20px">
    <div class="info-block">
      <h4>Proporción bloqueada</h4>
      <p>La distancia y escala entre el escudo heráldico y el bloque tipográfico son fijas; utilizar siempre el archivo vectorial maestro <code>maxwell-logo.svg</code>.</p>
    </div>
    <div class="info-block">
      <h4>Versión horizontal preferente</h4>
      <p>La disposición horizontal constituye la firma institucional principal para papelería, portal web, certificados y prensa.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 04</span>
  <span class="page-number">10</span>
</section>

<!-- PAGE 11 -->
<section class="page page-light">
  <div class="section-kicker">04 · Variantes oficiales del logotipo</div>
  <h2>Versiones de uso.</h2>

  <div class="logo-grid">
    <div class="logo-card">
      <div class="logo-stage" style="background:#FAF8F5">
        <svg viewBox="0 0 981 535" role="img" aria-label="Versión principal a color sobre Marfil">
          <use href="#maxwell-logo-color"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Principal (Full Color)</strong>
        <p>Aplicación prioritaria sobre Marfil Editorial (<code>#FAF8F5</code>) o blanco puro. Uso preferente en papelería, sitio web y certificaciones oficiales.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#162644;border-color:#162644">
        <svg viewBox="0 0 981 535" role="img" aria-label="Versión negativa sobre Azul Marino Profundo">
          <use href="#maxwell-logo-negative"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Negativa / Invertida sobre #162644</strong>
        <p>Tipografía en blanco puro, filete en Dorado Liderazgo y escudo de alto contraste sobre Azul Marino Profundo. Ideal para portadas, placas y banners.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#FFFFFF">
        <svg viewBox="0 0 981 535" role="img" aria-label="Versión monocromática positiva sobre blanco">
          <use href="#maxwell-logo-mono-dark"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Monocromática positiva</strong>
        <p>Reproducción a una tinta en Azul Marino / grafito sobre blanco. Autorizada para actas, formularios internos, sellos de goma y fotocopias.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#162644;border-color:#162644">
        <svg viewBox="0 0 981 535" role="img" aria-label="Versión monocromática negativa blanca sobre marino">
          <use href="#maxwell-logo-mono-light"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Monocromática negativa</strong>
        <p>Blanco puro sobre Azul Marino o Carmesí para grabados, serigrafía a una tinta, marcas de agua sobre fotografía y textiles oscuros.</p>
      </div>
    </div>
  </div>

  <p class="body-copy" style="margin-top:14px">
    Emplear únicamente las variantes oficiales suministradas en vector. No recrear la tipografía del logotipo
    ni alterar los colores del escudo heráldico.
  </p>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 04</span>
  <span class="page-number">11</span>
</section>

<!-- PAGE 12 -->
<section class="page page-white">
  <div class="section-kicker">04 · Escudo heráldico independiente</div>
  <h2>El blasón como<br>símbolo autónomo.</h2>

  <p class="lead">
    El escudo heráldico del Colegio John C. Maxwell cuenta con silueta y simbolismo suficientemente
    distintivos para funcionar de forma independiente en soportes reducidos, uniformes y avatares digitales.
  </p>

  <div class="emblem-pair">
    <div>
      <div class="emblem-stage" style="background:#FAF8F5">
        <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" role="img" aria-label="Escudo heráldico Maxwell sobre marfil">
          <use href="#maxwell-shield-color"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Escudo principal · Fondo claro</strong>
        <p>Uso en favicons, sellos de documentos, solapas de carpetas claras y encabezados compactos.</p>
      </div>
    </div>

    <div>
      <div class="emblem-stage" style="background:#162644;border-color:#162644">
        <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" role="img" aria-label="Escudo heráldico Maxwell sobre azul marino">
          <use href="#maxwell-shield-negative"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Escudo sobre fondo institucional oscuro</strong>
        <p>Uso en uniformes azul marino/carmesí, placas metálicas exteriores, pines y avatares sociales.</p>
      </div>
    </div>
  </div>

  <div class="two-col" style="margin-top:18px">
    <div class="info-block">
      <h4>Cuándo usar el escudo solo</h4>
      <p>Cuando el ancho disponible sea inferior a 130 px en digital o 32 mm en impreso, o en piezas donde el nombre completo ya figura en la composición.</p>
    </div>
    <div class="info-block">
      <h4>Legibilidad heráldica</h4>
      <p>No reducir el escudo por debajo de los mínimos permitidos para preservar el trazado del libro abierto, la flecha ascendente y la estrella dorada.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 04</span>
  <span class="page-number">12</span>
</section>

<!-- PAGE 12A -->
<section class="page page-light">
  <div class="section-kicker">04 · Aplicaciones de sello y distinción</div>
  <h2>Escudo enmarcado<br>y ediciones de honor.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:680px">
    Para insignias textiles, medallas de oratoria, diplomas de graduación y entornos digitales cuadrados,
    el escudo admite contenedores geométricos controlados en Azul Marino, Carmesí y Dorado Liderazgo.
  </p>

  <div class="logo-grid">
    <div class="logo-card">
      <div class="logo-stage" style="background:#162644;border-color:#162644">
        <div class="seal-circle">
          <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" role="img" aria-label="Sello circular bordado Maxwell">
            <use href="#maxwell-shield-negative"></use>
          </svg>
          <span>JOHN C. MAXWELL</span>
        </div>
      </div>
      <div class="logo-caption">
        <strong>Sello circular institucional (Uniforme / Medalla)</strong>
        <p>Marco circular en Dorado Liderazgo y filete carmesí para bordado de alta densidad en suéteres, polos y estandartes.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#FAF8F5">
        <div style="width:136px;height:136px;border-radius:28px;background:#162644;border:3px solid #D99B26;display:flex;align-items:center;justify-content:center;padding:20px;box-shadow:0 12px 24px rgba(22,38,68,0.24)">
          <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" style="height:92px;width:auto" role="img" aria-label="Ícono digital Maxwell">
            <use href="#maxwell-shield-negative"></use>
          </svg>
        </div>
      </div>
      <div class="logo-caption">
        <strong>Avatar y contenedor digital (Web / Redes)</strong>
        <p>Formato cuadrado redondeado con margen homogéneo para perfiles de Instagram, Facebook, TikTok y YouTube.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#FFFFFF">
        <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" style="height:136px;width:auto" role="img" aria-label="Escudo monocromático positivo">
          <use href="#maxwell-shield-mono-dark"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Escudo monocromático positivo</strong>
        <p>Para sellos en seco, cuños institucionales, formularios administrativos y papelería interna a una tinta.</p>
      </div>
    </div>

    <div class="logo-card">
      <div class="logo-stage" style="background:#8C1D2F;border-color:#8C1D2F">
        <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" style="height:136px;width:auto" role="img" aria-label="Escudo en relieve dorado sobre carmesí">
          <use href="#maxwell-shield-gold"></use>
        </svg>
      </div>
      <div class="logo-caption">
        <strong>Escudo en foil dorado (Edición de honor)</strong>
        <p>Reservado para estampado metálico en carpetas protocolares, diplomas de liderazgo y placas conmemorativas.</p>
      </div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 04</span>
  <span class="page-number">12A</span>
</section>

<!-- PAGE 12B -->
<section class="page page-white">
  <div class="section-kicker">04 · Área de seguridad y tamaños mínimos</div>
  <h2>Espacio para<br>respirar.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:680px">
    Se establece la unidad de medida modular <strong>1X</strong> equivalente al diámetro de la esfera dorada
    central que corona el escudo heráldico. Ningún texto, margen, fotografía ni elemento gráfico debe invadir
    este perímetro libre de <strong>1X</strong> en ninguno de los cuatro lados.
  </p>

  <div class="clearspace-box">
    <div class="clearspace-outer">
      <span class="cs-tag cs-top">1X</span>
      <span class="cs-tag cs-bottom">1X</span>
      <span class="cs-tag cs-left">1X</span>
      <span class="cs-tag cs-right">1X</span>
      <div class="clearspace-inner">
        <svg viewBox="0 0 981 535" role="img" aria-label="Diagrama técnico área de seguridad 1X">
          <use href="#maxwell-logo-color"></use>
        </svg>
      </div>
    </div>
  </div>

  <div class="rule"></div>

  <h3>Tamaños mínimos de reproducción</h3>
  <div class="four-col" style="margin-top:14px">
    <div class="info-block">
      <span class="metric">130 px</span>
      <h4>Logotipo digital</h4>
      <p>Ancho mínimo para conservar nitidez en la tipografía serif <em>COLEGIO JOHN C. MAXWELL</em>.</p>
    </div>
    <div class="info-block">
      <span class="metric">32 mm</span>
      <h4>Logotipo impreso</h4>
      <p>Ancho mínimo en papelería, tarjetas, sobres y material promocional impreso.</p>
    </div>
    <div class="info-block">
      <span class="metric">32 px</span>
      <h4>Escudo digital</h4>
      <p>Altura mínima recomendada para favicons, botones y avatares móviles.</p>
    </div>
    <div class="info-block">
      <span class="metric">12 mm</span>
      <h4>Escudo impreso</h4>
      <p>Altura mínima para sellos, pines metálicos y bordados textiles de precisión.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 04</span>
  <span class="page-number">12B</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 05: SISTEMA CROMÁTICO                            -->
<!-- ========================================================= -->
<section class="chapter" id="color">
  <span class="chapter-eyebrow">Capítulo Cinco · Identidad Cromática</span>
  <span class="chapter-number">05</span>
  <h2>Sistema cromático</h2>
  <p class="chapter-desc">
    Paleta institucional extraída del escudo y portal oficial del Colegio John C. Maxwell con códigos
    HEX, RGB, CMYK y aproximaciones Pantone, proporciones de uso y accesibilidad WCAG.
  </p>
</section>

<!-- PAGE 13 -->
<section class="page page-white">
  <div class="section-kicker">05 · Paleta institucional oficial</div>
  <h2>Tradición, autoridad<br>y distinción.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:720px">
    La combinación de Carmesí Institucional, Azul Marino Profundo y Dorado Liderazgo sobre Marfil Editorial
    proyecta rigor académico, identidad heráldica y calidez institucional inconfundible.
  </p>

  <div class="palette-grid">
    <div class="swatch-card">
      <div class="swatch" style="background:#8C1D2F"><span class="swatch-pct">Dominante</span></div>
      <div class="swatch-data">
        <strong>Carmesí Institucional</strong>
        <code>HEX #8C1D2F</code>
        <code>RGB 140, 29, 47</code>
        <code>CMYK 22, 96, 68, 30</code>
        <code>PMS 202 C (aprox.)</code>
      </div>
    </div>

    <div class="swatch-card">
      <div class="swatch" style="background:#162644"><span class="swatch-pct">Estructura</span></div>
      <div class="swatch-data">
        <strong>Azul Marino Profundo</strong>
        <code>HEX #162644</code>
        <code>RGB 22, 38, 68</code>
        <code>CMYK 100, 82, 38, 46</code>
        <code>PMS 289 C (aprox.)</code>
      </div>
    </div>

    <div class="swatch-card">
      <div class="swatch" style="background:#D99B26"><span class="swatch-pct">Acento</span></div>
      <div class="swatch-data">
        <strong>Dorado Liderazgo</strong>
        <code>HEX #D99B26</code>
        <code>RGB 217, 155, 38</code>
        <code>CMYK 14, 38, 96, 2</code>
        <code>PMS 7555 C (aprox.)</code>
      </div>
    </div>

    <div class="swatch-card">
      <div class="swatch" style="background:#2B303A"><span class="swatch-pct">Neutro</span></div>
      <div class="swatch-data">
        <strong>Gris Pizarra</strong>
        <code>HEX #2B303A</code>
        <code>RGB 43, 48, 58</code>
        <code>CMYK 74, 65, 53, 56</code>
        <code>PMS 432 C (aprox.)</code>
      </div>
    </div>

    <div class="swatch-card swatch-light">
      <div class="swatch" style="background:#FAF8F5;border-bottom:1px solid #E2DDD5"><span class="swatch-pct">Superficie</span></div>
      <div class="swatch-data">
        <strong>Marfil Editorial</strong>
        <code>HEX #FAF8F5</code>
        <code>RGB 250, 248, 245</code>
        <code>CMYK 1, 2, 3, 0</code>
        <code>PMS Warm White</code>
      </div>
    </div>
  </div>

  <p class="body-copy" style="margin-top:9px;font-size:11px">
    <strong>Color auxiliar de soporte:</strong> Blanco Puro <code>#FFFFFF</code> (RGB <code>255, 255, 255</code> · CMYK <code>0, 0, 0, 0</code>) para tarjetas limpias, papelería y contrastes inversos.
  </p>

  <div class="rule"></div>

  <h3>Proporción orientativa de uso (35% / 35% / 15% / 10% / 5%)</h3>
  <div class="color-bar" role="img" aria-label="Barra proporcional: 35% Marfil Editorial, 35% Azul Marino y Carmesí, 15% Dorado Liderazgo, 10% Gris Pizarra, 5% Blanco Puro">
    <span style="width:35%;background:#FAF8F5;color:#162644;border-right:1px solid #E2DDD5">35%</span>
    <span style="width:35%;background:linear-gradient(90deg,#162644 50%,#8C1D2F 50%);color:#FFFFFF">35%</span>
    <span style="width:15%;background:#D99B26;color:#162644">15%</span>
    <span style="width:10%;background:#2B303A;color:#FFFFFF">10%</span>
    <span style="width:5%;background:#FFFFFF;color:#162644;border-left:1px solid #E2DDD5">5%</span>
  </div>
  <p class="body-copy" style="margin-top:8px;font-size:11.2px">
    Marfil Editorial 35% · Azul Marino y Carmesí 35% · Dorado Liderazgo 15% · Gris Pizarra 10% · Blanco Puro 5%.
  </p>

  <div class="dark-panel" style="margin-top:18px;padding:18px 22px">
    <span class="eyebrow gold-text">Reglas de contraste y accesibilidad (WCAG 2.1)</span>
    <p style="font-size:11.4px;margin-top:6px">
      Asegurar una relación mínima de <strong>4.5:1</strong> en textos de lectura. Evitar Dorado Liderazgo (<code>#D99B26</code>) como texto pequeño sobre Marfil o Blanco; reservarlo para acentos, filetes y texto sobre Azul Marino Profundo.
    </p>
    <div class="contrast-grid">
      <div class="contrast-chip" style="background:#162644;color:#FAF8F5;border:1px solid rgba(255,255,255,0.2)"><span>Marino</span><span>13.9:1 AAA</span></div>
      <div class="contrast-chip" style="background:#8C1D2F;color:#FFFFFF"><span>Carmesí</span><span>7.8:1 AAA</span></div>
      <div class="contrast-chip" style="background:#D99B26;color:#162644"><span>Dorado</span><span>6.6:1 AA+</span></div>
      <div class="contrast-chip" style="background:#FAF8F5;color:#2B303A"><span>Pizarra</span><span>12.6:1 AAA</span></div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 05</span>
  <span class="page-number">13</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 06: SISTEMA TIPOGRÁFICO                          -->
<!-- ========================================================= -->
<section class="chapter chapter-dark" id="tipografia">
  <span class="chapter-eyebrow">Capítulo Seis · Voz Visual</span>
  <span class="chapter-number">06</span>
  <h2>Sistema tipográfico</h2>
  <p class="chapter-desc">
    Tríada tipográfica oficial: Playfair Display para titulares editoriales solemnes, Montserrat para
    numerales y etiquetas UI, y Open Sans para documentación y lectura prolongada.
  </p>
</section>

<!-- PAGE 14 -->
<section class="page page-white">
  <div class="section-kicker">06 · Familias oficiales y jerarquía</div>
  <h2>Tres familias.<br>Prestigio y claridad.</h2>

  <div class="three-col" style="margin-top:18px;gap:14px">
    <div class="type-card" style="border-top-color:var(--maxwell-crimson)">
      <span class="eyebrow crimson-text" style="font-size:8.5px">Titulares Editoriales</span>
      <div class="type-family" style="font-family:var(--serif);font-weight:800">Playfair Display</div>
      <div class="type-weights">
        <span class="weight-pill" style="font-family:var(--serif);font-weight:700">700 Bold</span>
        <span class="weight-pill" style="font-family:var(--serif);font-weight:800">800 ExtraBold</span>
        <span class="weight-pill" style="font-family:var(--serif);font-style:italic;font-weight:600">Italic</span>
      </div>
      <div class="type-alphabet" style="font-family:var(--serif);font-weight:700">
        ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>
        abcdefghijklmnñopqrstuvwxyz<br>
        0123456789 · áéíóú · ¿¡
      </div>
    </div>

    <div class="type-card" style="border-top-color:var(--maxwell-gold)">
      <span class="eyebrow" style="color:var(--maxwell-navy);font-size:8.5px">Numerales · UI · Tags</span>
      <div class="type-family" style="font-family:var(--display);font-weight:800">Montserrat</div>
      <div class="type-weights">
        <span class="weight-pill" style="font-family:var(--display);font-weight:700">700 Bold</span>
        <span class="weight-pill" style="font-family:var(--display);font-weight:800">800 Extra</span>
        <span class="weight-pill" style="font-family:var(--display);font-weight:900">900 Black</span>
      </div>
      <div class="type-alphabet" style="font-family:var(--display);font-weight:700">
        ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>
        abcdefghijklmnñopqrstuvwxyz<br>
        0123456789 · áéíóú · ¿¡
      </div>
    </div>

    <div class="type-card" style="border-top-color:var(--maxwell-navy)">
      <span class="eyebrow" style="color:var(--maxwell-navy);font-size:8.5px">Cuerpo y Documentos</span>
      <div class="type-family" style="font-family:var(--body);font-weight:400">Open Sans</div>
      <div class="type-weights">
        <span class="weight-pill" style="font-family:var(--body);font-weight:400">400 Reg</span>
        <span class="weight-pill" style="font-family:var(--body);font-weight:600">600 Semi</span>
        <span class="weight-pill" style="font-family:var(--body);font-weight:700">700 Bold</span>
      </div>
      <div class="type-alphabet" style="font-family:var(--body);font-weight:400">
        ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>
        abcdefghijklmnñopqrstuvwxyz<br>
        0123456789 · áéíóú · ¿¡
      </div>
    </div>
  </div>

  <div class="hierarchy-table">
    <div class="hierarchy-row">
      <span class="hierarchy-label">H1 · Portada / Hero</span>
      <div style="font-family:var(--serif);font-weight:800;font-size:27px;color:var(--maxwell-navy);line-height:1.05">Formando Líderes Para El Futuro.</div>
      <span class="hierarchy-spec">Playfair Display 800 · 46–64 px</span>
    </div>
    <div class="hierarchy-row">
      <span class="hierarchy-label">H2 · Sección</span>
      <div style="font-family:var(--serif);font-weight:800;font-size:21px;color:var(--maxwell-crimson)">Programa de Neurooratoria</div>
      <span class="hierarchy-spec">Playfair Display 700–800 · 32–42 px</span>
    </div>
    <div class="hierarchy-row">
      <span class="hierarchy-label">H3 · Subtítulo / UI</span>
      <div style="font-family:var(--display);font-weight:800;font-size:15.5px;color:var(--maxwell-navy)">Liderazgo Positivo y Excelencia</div>
      <span class="hierarchy-spec">Montserrat 700–800 · 18–22 px</span>
    </div>
    <div class="hierarchy-row">
      <span class="hierarchy-label">Lead · Bajada</span>
      <div style="font-family:var(--body);font-weight:400;font-size:13.2px;color:var(--maxwell-slate)">Primera institución educativa de Sucre dedicada a la formación de líderes éticos.</div>
      <span class="hierarchy-spec">Open Sans 400 · 15–17 px / 1.8</span>
    </div>
    <div class="hierarchy-row">
      <span class="hierarchy-label">Body · Lectura</span>
      <div style="font-family:var(--body);font-weight:400;font-size:11.8px;color:var(--ink-muted)">Textos de circulares, informes de profesores guías, certificados y portal web.</div>
      <span class="hierarchy-spec">Open Sans 400 · 12.5–14 px / 1.8</span>
    </div>
    <div class="hierarchy-row" style="border-bottom:none">
      <span class="hierarchy-label">Caption / Tag</span>
      <div><span class="tag" style="margin:0">ADMISIONES 2027 · SUCRE</span></div>
      <span class="hierarchy-spec">Montserrat 800 · 9.5–10 px +1.8px</span>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 06</span>
  <span class="page-number">14</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 07: SISTEMA GRÁFICO, FOTOGRAFÍA E ICONOGRAFÍA    -->
<!-- ========================================================= -->
<section class="chapter" id="grafico">
  <span class="chapter-eyebrow">Capítulo Siete · Lenguaje Visual</span>
  <span class="chapter-number">07</span>
  <h2>Sistema gráfico, fotografía e iconografía</h2>
  <p class="chapter-desc">
    Planos diagonales derivados de la partición del escudo heráldico, tramas institucionales,
    dirección fotográfica real en Sucre e iconografía lineal geométrica.
  </p>
</section>

<!-- PAGE 15 -->
<section class="page page-light">
  <div class="section-kicker">07 · Geometría, fotografía e iconografía</div>
  <h2>Geometría heráldica<br>y rostros reales.</h2>

  <div class="two-col" style="margin-top:18px;gap:22px">
    <div>
      <div class="graphic-demo">
        <div class="diagonal d1"></div>
        <div class="diagonal d2"></div>
        <div class="diagonal d3"></div>
        <div class="graphic-label">PARTICIÓN DIAGONAL · -25°</div>
      </div>
      <h4 style="margin-top:11px;color:var(--maxwell-navy)">Diagonales inspiradas en el escudo</h4>
      <p class="body-copy" style="margin-top:4px;font-size:11.4px">
        Inspiradas en el ascenso diagonal del rayo dorado y la partición heráldica carmesí/azul marino,
        las cintas <code>skew(-25deg)</code> dinamizan portadas, separadores y campañas de Admisiones.
      </p>
    </div>

    <div>
      <div class="pattern-maxwell">
        <div class="pattern-badge">Retícula Heráldica</div>
      </div>
      <h4 style="margin-top:11px;color:var(--maxwell-navy)">Tramas institucionales</h4>
      <p class="body-copy" style="margin-top:4px;font-size:11.4px">
        Tramas diagonales sutiles de baja opacidad sobre Marfil Editorial para guardas de certificados,
        carpetas protocolares y fondos de apoyo sin competir con el mensaje principal.
      </p>
    </div>
  </div>

  <div class="rule"></div>

  <div class="two-col" style="gap:24px">
    <div>
      <h3>Dirección fotográfica</h3>
      <div class="photo-editorial-sample">
        <img src="{IMG_EDITORIAL_FOTO}" alt="Dirección fotográfica real: Club de Oratoria y vida escolar en el Colegio John C. Maxwell, Sucre">
      </div>
      <ul class="clean-list" style="margin-top:8px">
        <li><strong>Escenas reales:</strong> oratoria en podio, liderazgo estudiantil, ferias científicas, artes plásticas y aulas cálidas de Sucre.</li>
        <li><strong>Criterio de luz:</strong> tonos naturales cálidos, uniformes ordenados y expresiones auténticas de seguridad y alegría.</li>
      </ul>
    </div>

    <div>
      <h3>Iconografía lineal geométrica</h3>
      <p class="body-copy" style="font-size:11.4px;margin-top:6px">
        Trazo limpio de <code>1.8 px</code> en Azul Marino (<code>#162644</code>) con acentos selectivos en Dorado Liderazgo (<code>#D99B26</code>) y Carmesí (<code>#8C1D2F</code>).
      </p>
      <div class="icon-grid">
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1" stroke="#D99B26"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>
          <span>Oratoria</span>
        </div>
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="#D99B26"/></svg>
          <span>Liderazgo</span>
        </div>
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="#8C1D2F"/></svg>
          <span>Académico</span>
        </div>
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.5L5.5 18a2 2 0 0 0 1.7 3h9.6a2 2 0 0 0 1.7-3L14 9.5V3"/><line x1="8" y1="15" x2="16" y2="15" stroke="#D99B26"/></svg>
          <span>Ciencias</span>
        </div>
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="#D99B26"/><circle cx="17.5" cy="10.5" r=".5" fill="#8C1D2F"/><circle cx="8.5" cy="7.5" r=".5" fill="#162644"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.7 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.4-10-8.4z"/></svg>
          <span>Artes</span>
        </div>
        <div class="icon-tile">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#162644" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="#8C1D2F"/><path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#D99B26"/></svg>
          <span>Proyección</span>
        </div>
      </div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 07</span>
  <span class="page-number">15</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 08: APLICACIONES DE MARCA                        -->
<!-- ========================================================= -->
<section class="chapter chapter-dark" id="aplicaciones">
  <span class="chapter-eyebrow">Capítulo Ocho · Ecosistema de Marca</span>
  <span class="chapter-number">08</span>
  <h2>Aplicaciones de marca</h2>
  <p class="chapter-desc">
    Aplicación integral de la identidad en papelería oficial y certificados de liderazgo, uniformes
    escolares bordados, merchandising, señalética en Sucre y ecosistema digital oficial.
  </p>
</section>

<!-- PAGE 16: PAPELERÍA OFICIAL -->
<section class="page page-white">
  <div class="section-kicker">08 · Papelería oficial y certificaciones</div>
  <h2>Distinción en cada<br>documento oficial.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:720px">
    Cada comunicado, certificado de liderazgo y carpeta protocolar transmite la seriedad académica
    y el carácter formativo del Colegio John C. Maxwell.
  </p>

  <div class="photo-hero-frame">
    <img src="{IMG_PAPELERIA}" alt="Papelería oficial Colegio John C. Maxwell: hoja membretada, certificado de liderazgo y neurooratoria, carpeta azul marino con estampado dorado y credencial administrativa">
  </div>
  <div class="mockup-info" style="display:flex;justify-content:space-between;align-items:baseline;gap:16px">
    <strong>Sistema de papelería institucional · Sucre, Bolivia</strong>
    <p style="margin-top:0">Hoja membretada A4 · Certificado de Liderazgo Carta · Carpeta #162644 / foil #D99B26 · Credencial PVC</p>
  </div>

  <div class="rule"></div>

  <div class="four-col">
    <div class="info-block">
      <h4>Hoja membretada</h4>
      <p>Papel bond marfil 90 g/m² con banda tricolor superior y pie oficial Calle Arenales N° 210.</p>
    </div>
    <div class="info-block">
      <h4>Certificado de Liderazgo</h4>
      <p>Opalina marfil 240 g/m² con marco doble azul/dorado, sello oficial y firmas de autoridades.</p>
    </div>
    <div class="info-block">
      <h4>Carpeta protocolar</h4>
      <p>Cartulina mate 350 g/m² en Azul Marino y Carmesí con hot-stamping metálico en Dorado Liderazgo.</p>
    </div>
    <div class="info-block">
      <h4>Credencial PVC</h4>
      <p>Tarjeta vertical CR-80 en Azul Marino y Carmesí para Dirección General, Dirección Académica y docentes.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 08</span>
  <span class="page-number">16</span>
</section>

<!-- PAGE 17: UNIFORMES, MERCHANDISING Y SEÑALÉTICA -->
<section class="page page-light">
  <div class="section-kicker">08 · Uniformes, merchandising y señalética</div>
  <h2>Identidad que se viste<br>y proyecta en el campus.</h2>

  <div class="photo-grid-2">
    <div class="photo-card">
      <div class="photo-card-frame">
        <img src="{IMG_UNIFORME}" alt="Uniforme escolar oficial Colegio John C. Maxwell en carmesí y azul marino con detalle del escudo bordado en alta densidad">
      </div>
      <div class="mockup-info">
        <strong>Uniforme escolar oficial y escudo bordado</strong>
        <p>Polo carmesí (<code>#8C1D2F</code>) y suéter azul marino (<code>#162644</code>) con ribete dorado y escudo bordado en pecho izquierdo.</p>
      </div>
    </div>

    <div class="photo-card">
      <div class="photo-card-frame">
        <img src="{IMG_TOTE_LANYARD}" alt="Tote bag ecológica de algodón marfil con logotipo oficial Colegio John C. Maxwell y lanyard estudiantil azul marino y dorado">
      </div>
      <div class="mockup-info">
        <strong>Tote bag institucional y lanyard estudiantil</strong>
        <p>Bolsa de lona natural (<code>#FAF8F5</code>) con logotipo completo y cinta tejida azul marino/dorado con credencial estudiantil.</p>
      </div>
    </div>

    <div class="photo-card">
      <div class="photo-card-frame">
        <img src="{IMG_PLACA_SUCRE}" alt="Placa exterior institucional en Azul Marino Profundo y bronce dorado montada en fachada patrimonial blanca de Sucre, Calle Arenales N° 210">
      </div>
      <div class="mockup-info">
        <strong>Placa exterior patrimonial · Sucre</strong>
        <p>Metal lacado en <code>#162644</code> con bisel dorado mate y acento carmesí sobre muro colonial blanco en Calle Arenales N° 210.</p>
      </div>
    </div>

    <div class="photo-card">
      <div class="photo-card-frame">
        <img src="{IMG_SENALETICA}" alt="Señalética interior modular en pasillo del Colegio John C. Maxwell: Aula de Liderazgo y Neurooratoria y Laboratorio de Ciencias">
      </div>
      <div class="mockup-info">
        <strong>Señalética interior de aulas</strong>
        <p>Placas modulares de alto contraste para <em>Aula de Liderazgo y Neurooratoria</em> (<code>A12</code>) y <em>Laboratorio de Ciencias</em> (<code>L01</code>).</p>
      </div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 08</span>
  <span class="page-number">17</span>
</section>

<!-- PAGE 18: ECOSISTEMA DIGITAL -->
<section class="page page-white">
  <div class="section-kicker">08 · Ecosistema digital y redes sociales</div>
  <h2>Presencia digital<br>clara y coherente.</h2>

  <div class="photo-hero-frame">
    <img src="{IMG_DIGITAL}" alt="Portátil MacBook Pro mostrando el portal oficial colegiojohnmaxwell.com y smartphone con versión móvil del Colegio John C. Maxwell">
  </div>
  <div class="mockup-info" style="display:flex;justify-content:space-between;align-items:baseline;gap:16px">
    <strong>Portal Web Oficial (<code>colegiojohnmaxwell.com</code>) y experiencia móvil</strong>
    <p style="margin-top:0">Arquitectura clara en Marfil, Carmesí Institucional y Azul Marino Profundo orientada a familias y Admisiones 2027.</p>
  </div>

  <div class="rule"></div>

  <div class="digital-bottom-grid">
    <div class="mockup-stage">
      <div class="m-social-pair">
        <div class="m-ig-square">
          <div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center">
            <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" style="height:26px;width:auto"><use href="#maxwell-shield-negative"></use></svg>
            <span style="font-family:var(--display);font-size:5.4px;color:#F4D58D;font-weight:800">SUCRE · BOLIVIA</span>
          </div>
          <div style="position:relative;z-index:2">
            <span style="font-family:var(--display);font-size:5.8px;letter-spacing:1.2px;color:#D99B26;font-weight:800">ADMISIONES 2027</span>
            <h4 style="font-family:var(--serif);font-size:13.5px;line-height:1.15;margin-top:3px;max-width:98px">Formando <span class="gold-text">Líderes.</span></h4>
            <span style="font-size:5.3px;opacity:0.85;display:block;margin-top:4px">Primaria y Secundaria · Oratoria</span>
          </div>
        </div>

        <div class="m-ig-vert">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <svg viewBox="0 0 {SHIELD_W} {SHIELD_H}" style="height:22px;width:auto"><use href="#maxwell-shield-color"></use></svg>
            <span style="font-family:var(--display);font-size:5px;color:#8C1D2F;font-weight:800">ORATORIA</span>
          </div>
          <div>
            <div style="height:60px;border-radius:3px;overflow:hidden;margin-bottom:6px;border:1px solid #E2DDD5">
              <img src="{IMG_EDITORIAL_FOTO}" alt="Club de Oratoria Maxwell" style="width:100%;height:100%;object-fit:cover;object-position:left center;display:block">
            </div>
            <strong style="font-family:var(--serif);font-size:9.2px;line-height:1.2;display:block">Liderazgo que transforma.</strong>
            <span style="font-size:5.2px;color:#4A5160;display:block;margin-top:3px">colegiojohnmaxwell.com · 1080×1350</span>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3>Plantillas de redes sociales</h3>
      <p class="body-copy" style="margin-top:8px;font-size:11.6px">
        Sistema gráfico unificado para <strong>Facebook, Instagram, TikTok y YouTube</strong> en formatos
        <code>1080×1080</code>, <code>1080×1350</code> y <code>1080×1920</code>, combinando fotografía escolar
        real con bloques en Azul Marino, Carmesí y Dorado Liderazgo.
      </p>
      <div style="margin-top:10px">
        <span class="tag">Admisiones 2027</span>
        <span class="tag">Club de Oratoria</span>
        <span class="tag">Feria de Ciencias</span>
        <span class="tag tag-crimson">AYNI Social</span>
      </div>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 08</span>
  <span class="page-number">18</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 09: NORMAS DE USO Y CORRECTA APLICACIÓN          -->
<!-- ========================================================= -->
<section class="chapter" id="normas">
  <span class="chapter-eyebrow">Capítulo Nueve · Integridad Visual</span>
  <span class="chapter-number">09</span>
  <h2>Normas de uso y correcta aplicación</h2>
  <p class="chapter-desc">
    Comparativa visual de usos permitidos frente a alteraciones prohibidas del escudo heráldico
    y lista oficial de verificación previa a toda publicación o impresión.
  </p>
</section>

<!-- PAGE 19 -->
<section class="page page-light">
  <div class="section-kicker">09 · Usos permitidos vs. incorrectos</div>
  <h2>Preservar el rigor<br>heráldico.</h2>

  <p class="body-copy" style="margin-top:10px;max-width:700px">
    La coherencia construye prestigio institucional. Toda aplicación del logotipo y del escudo
    debe respetar proporciones, colores oficiales y condiciones de contraste.
  </p>

  <div class="dodont-grid">
    <div class="dodont-card">
      <div class="dodont-badge badge-do">✓ Correcto</div>
      <div class="dodont-stage" style="background:#FAF8F5">
        <svg viewBox="0 0 981 535"><use href="#maxwell-logo-color"></use></svg>
      </div>
      <div class="dodont-note">
        <strong>Integridad y margen 1X</strong><br>
        Logotipo oficial intacto sobre Marfil Editorial con contraste óptimo.
      </div>
    </div>

    <div class="dodont-card">
      <div class="dodont-badge badge-dont">✕ No deformar</div>
      <div class="dodont-stage dodont-strike" style="background:#FEF2F2">
        <svg viewBox="0 0 981 535" style="transform:scaleX(1.36) scaleY(0.68)"><use href="#maxwell-logo-color"></use></svg>
      </div>
      <div class="dodont-note">
        <strong>Nunca estirar</strong><br>
        Prohibido distorsionar el escudo heráldico o la tipografía del nombre.
      </div>
    </div>

    <div class="dodont-card">
      <div class="dodont-badge badge-dont">✕ No recolorear</div>
      <div class="dodont-stage dodont-strike" style="background:#FEF2F2">
        <svg viewBox="0 0 981 535"><use href="#maxwell-logo-bad-color"></use></svg>
      </div>
      <div class="dodont-note">
        <strong>Colores ajenos</strong><br>
        Prohibido sustituir Carmesí, Azul Marino o Dorado por tonos externos.
      </div>
    </div>

    <div class="dodont-card">
      <div class="dodont-badge badge-dont">✕ Bajo contraste</div>
      <div class="dodont-stage dodont-strike" style="background:repeating-linear-gradient(45deg,#8C1D2F,#8C1D2F 8px,#162644 8px,#162644 16px)">
        <svg viewBox="0 0 981 535" style="opacity:0.9"><use href="#maxwell-logo-color"></use></svg>
      </div>
      <div class="dodont-note">
        <strong>Fondo ruidoso</strong><br>
        No aplicar la versión positiva sobre fondos oscuros o tramas saturadas.
      </div>
    </div>
  </div>

  <div class="rule"></div>

  <h3>Lista de verificación antes de publicar</h3>
  <div class="two-col" style="margin-top:8px">
    <ul class="clean-list">
      <li>El logotipo y el escudo provienen del archivo vectorial oficial <code>maxwell-logo.svg</code>.</li>
      <li>Se respeta el área de seguridad <strong>1X</strong> y los tamaños mínimos definidos en el Capítulo 04.</li>
      <li>Los tonos coinciden exactamente con Carmesí <code>#8C1D2F</code>, Marino <code>#162644</code> y Dorado <code>#D99B26</code>.</li>
      <li>Se emplea la tríada oficial <strong>Playfair Display</strong>, <strong>Montserrat</strong> y <strong>Open Sans</strong>.</li>
    </ul>
    <ul class="clean-list">
      <li>El contraste de lectura cumple los estándares WCAG 2.1 (mínimo 4.5:1).</li>
      <li>El lema <em>Formando Líderes Para El Futuro</em> y los nombres oficiales están libres de erratas.</li>
      <li>Dirección (<code>Calle Arenales N° 210</code>), WhatsApp y correo oficial están verificados.</li>
      <li>La pieza cuenta con visto bueno de Dirección General / Dirección Académica.</li>
    </ul>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 09</span>
  <span class="page-number">19</span>
</section>

<!-- ========================================================= -->
<!-- CAPÍTULO 10: GOBERNANZA, AUTORIDADES Y CONTACTO OFICIAL   -->
<!-- ========================================================= -->
<section class="chapter chapter-dark" id="gobernanza">
  <span class="chapter-eyebrow">Capítulo Diez · Custodia Institucional</span>
  <span class="chapter-number">10</span>
  <h2>Gobernanza, estructura institucional y contacto</h2>
  <p class="chapter-desc">
    Autoridades responsables de la identidad institucional, directorio verificado en Sucre,
    canales digitales oficiales y flujo de aprobación de piezas de marca.
  </p>
</section>

<!-- PAGE 20 -->
<section class="page page-white">
  <div class="section-kicker">10 · Autoridades, contacto oficial y gobernanza</div>
  <h2>Custodia institucional<br>y contacto oficial.</h2>

  <div class="two-col" style="margin-top:18px;gap:26px">
    <!-- Authorities & Official Contact Panel -->
    <div class="dark-panel" style="padding:22px 24px">
      <span class="eyebrow gold-text">Autoridades y Directorio Oficial</span>

      <div style="margin-top:10px">
        <div class="contact-item">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D99B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <div>
            <small>Autoridades Institucionales</small>
            <strong>Director General: Juan José García Cruz<br>Directora Académica: Lynda Alejandra López</strong>
          </div>
        </div>

        <div class="contact-item">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D99B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div>
            <small>Dirección Oficial</small>
            <strong>Calle Arenales N° 210 (entre Loa y Destacamento 111), Sucre, Bolivia</strong>
          </div>
        </div>

        <div class="contact-item">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D99B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <div>
            <small>Teléfono / WhatsApp</small>
            <strong>+591 75755339</strong>
          </div>
        </div>

        <div class="contact-item">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D99B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>
          <div>
            <small>Correo Institucional</small>
            <strong>colegiojohnmaxwellsucre@gmail.com</strong>
          </div>
        </div>

        <div class="contact-item">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#D99B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <div>
            <small>Portal Web y Redes Oficiales</small>
            <strong>colegiojohnmaxwell.com<br>Facebook · Instagram · TikTok · YouTube</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Governance Rules -->
    <div>
      <h3>Estructura y reglas de gobernanza</h3>
      <p class="body-copy" style="margin-top:8px">
        La custodia oficial de la marca corresponde a <strong>Dirección General</strong> y
        <strong>Dirección Académica</strong>, garantizando unidad visual en todos los actos, publicaciones,
        uniformes y convenios del Colegio John C. Maxwell.
      </p>
      <ul class="clean-list" style="margin-top:10px">
        <li><strong>Activos maestros:</strong> únicamente se autorizan vectores oficiales (<code>.svg</code> / <code>.pdf</code>) entregados por Dirección.</li>
        <li><strong>Proveedores textiles e imprenta:</strong> deben verificar códigos CMYK/Pantone y densidad de bordado antes de producir.</li>
        <li><strong>Eventos y certámenes:</strong> toda pieza para concursos de oratoria, ferias científicas o proyección social requiere revisión previa.</li>
        <li><strong>Actualización controlada:</strong> revisiones anuales documentadas por versión y fecha de emisión.</li>
      </ul>
    </div>
  </div>

  <div class="rule"></div>

  <h3>Flujo de aprobación institucional</h3>
  <div class="five-col" style="margin-top:12px">
    <div class="info-block">
      <span class="metric" style="font-size:25px">01</span>
      <h4>Solicitud</h4>
      <p>Objetivo, soporte y audiencia educativa.</p>
    </div>
    <div class="info-block">
      <span class="metric" style="font-size:25px">02</span>
      <h4>Diseño</h4>
      <p>Aplicación fiel de escudo, paleta y tipografía.</p>
    </div>
    <div class="info-block">
      <span class="metric" style="font-size:25px">03</span>
      <h4>Control</h4>
      <p>Verificación contra el checklist del Cap. 09.</p>
    </div>
    <div class="info-block">
      <span class="metric" style="font-size:25px">04</span>
      <h4>Aprobación</h4>
      <p>Visto bueno de Dirección General / Académica.</p>
    </div>
    <div class="info-block">
      <span class="metric" style="font-size:25px">05</span>
      <h4>Difusión</h4>
      <p>Publicación oficial y resguardo del archivo maestro.</p>
    </div>
  </div>

  <span class="page-running-brand">COLEGIO JOHN C. MAXWELL · CAPÍTULO 10</span>
  <span class="page-number">20</span>
</section>

<!-- ========================================================= -->
<!-- CIERRE (CLOSING PAGE)                                     -->
<!-- ========================================================= -->
<section class="page closing" id="cierre">
  <div class="closing-inner">
    <div class="closing-logo">
      <svg viewBox="0 0 981 535" role="img" aria-label="Colegio John C. Maxwell">
        <use href="#maxwell-logo-negative"></use>
      </svg>
    </div>

    <span class="eyebrow gold-text">Unidad Educativa · Sucre, Bolivia</span>

    <h2 style="margin-top:18px">
      Formando<br>
      Líderes Para<br>
      <span>El Futuro.</span>
    </h2>

    <p class="body-copy" style="margin-top:24px;max-width:560px;color:rgba(250,248,245,0.86)">
      Colegio John C. Maxwell · Manual de Identidad Institucional<br>
      Calle Arenales N° 210 (entre Loa y Destacamento 111), Sucre, Bolivia<br>
      +591 75755339 · colegiojohnmaxwellsucre@gmail.com · colegiojohnmaxwell.com<br>
      Documento maestro oficial · Versión 1.0 · 2026
    </p>

    <div class="footer-note">
      FORMACIÓN INTEGRAL · LIDERAZGO CON VALORES · EXCELENCIA ACADÉMICA
    </div>
  </div>

  <span class="page-number" style="color:var(--white)">MAXWELL · 2026</span>
</section>

</div>
</body>
</html>
"""

OUT_HTML.write_text(html_doc, encoding="utf-8")
print(f"Generated {OUT_HTML} ({len(html_doc):,} chars)")
