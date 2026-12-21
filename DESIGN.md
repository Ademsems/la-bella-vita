# La Bella Vita — design direction (v6, "cinematic unslop")

**Character:** morning light · Amalfi stone · quiet confidence. Lifestyle, never gym.

**One bold move: the hero.** Alessandro's portrait, large and bleeding off the right edge into the page tone
(`paper`), with the wordmark stacked in Oswald on the left and revealed word by word through a clip mask. A very
slow push-in (scale 1 → 1.05 over 24 s) is the only motion on the photo. Everything else stays quiet around it.

**Second idea: the Pillars deck** (lg+). Four panels stack as you scroll; the one being covered shrinks to 94% and
dims. Below `lg` it is a plain stack.

## Tokens (`tailwind.config.ts`, `app/globals.css`)
| Token | Value | Rule |
|---|---|---|
| turquoise / med-blue | `#4BC6C8` / `#7ED6E0` | brand colour, structure; text uses the darker `#2a7f81` (AA) |
| amber / amber-dark | `#F59E0B` / `#D97706` | **primary CTAs only** (+ the first hero keyword, Italian pillar labels) |
| gold | `#C6A769` | hairlines only (1px rules, the eyebrow dash) — never fills, never text |
| ink | `#1B2326` | all text; replaces `gray-900/600/500` for new work |
| paper | `#FAF6F0` | hero + navbar tone |
| sea | `#17393B` | the single dark tone: logo, Corporate panel, CTA band, Mindset panel |
| champagne / beige / powder-pink | unchanged | section and panel backgrounds |
| radius | `rounded-card` = 10px | the only radius (dots/avatars stay round) |
| shadow | `shadow-soft` | the only shadow |

Type: Oswald (headings, `.h-section` clamp 2.5–4.5rem, tight tracking, no forced uppercase) + Google Sans (body,
17px/1.7, `.measure` = 58ch). Eyebrows are sentence case with a gold dash (`.eyebrow`).

## Motion system
One reveal language: `useReveal()` (`components/ui/Reveal.tsx`) — 14px rise + fade, once. Reduced motion renders
the final state (`initial={false}`). One hover idea: colour change on buttons. No tilt, glow, sheen, grain, glass,
cursor tracking or border beams.

## What survives
Oswald + Google Sans, turquoise/champagne world, amber CTA, all copy, all Sheet keys and behaviour.
