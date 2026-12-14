# Image prompts for the AI image tool

Save the results in `/assets/ai/` with exactly these filenames, then run `python3 assets/sync_ai.py`. The page picks them up by filename and keeps the layout.

| # | File | Format | Slot on the page | Prompt |
|---|------|--------|------------------|--------|
| 1 | `hero.jpg` | 16:9, 2560 px wide | Hero, full bleed | Back view of a woman in a black satin evening dress walking through a dim lounge with red neon edges and a mirrored wall, shot on 35mm film, flash photography look, slight motion blur, film grain. |
| 2 | `people-1.jpg` | 4:5 portrait | Occasions tile "Romantic night" | Profile of a woman with a champagne glass, dark red velvet booth, warm practical lights, candid, shallow depth of field, 50mm, grain. |
| 3 | `people-2.jpg` | 4:5 | Occasions tile "Birthday", gallery | Two friends toasting at a bar, faces partly turned away, golden bokeh behind, candid party photo, slight overexposure, grain. |
| 4 | `people-3.jpg` | 4:5 | Intro photo, gallery | Silhouette of a woman against a red neon sign in a dark room, backlit, smoke, editorial. |
| 5 | `people-4.jpg` | 3:4 | Occasions tile "Corporate party", gallery | Man in a dark suit leaning on a bar, shoulders up, face in half shadow, moody, 85mm. |
| 6 | `group.jpg` | 3:2 | Intro photo, gallery | Group of friends in elegant outfits laughing in a private lounge room, seen from behind and the side, warm light, disposable camera look. |
| 7 | `sauna.jpg` | 3:2 | Occasions tile "Rent a VIP sauna", gallery | Luxurious private wooden sauna with dark wood, red LED strip light, a bottle on a tray, empty, no people, wide angle. |
| 8 | `bar.jpg` | 3:2 | Intro photo, gallery | Close detail of a cocktail being poured, red neon reflection on the glass, black bar top, macro, shallow depth of field. |
| 9 | `party.jpg` | 3:2 | Occasions tile "Bachelor party", gallery | Crowd silhouettes with hands up under red and white stage lights, DJ booth far in the back, haze. |
| 10 | `night-city.jpg` | 16:9 | Reserved for the footer or location background | Tallinn old town street at night after rain, a lit door with a small red light, reflections, empty street, cinematic. |

Tip: upload 2 or 3 frames from the video as style reference so rooms and colours stay close to the real venue.

## Style rules (paste under every prompt)
- Looks like real analog photography, not an illustration.
- Visible film grain, imperfect focus, natural skin texture; avoid perfect plastic skin.
- Avoid close ups of hands and teeth.
- Avoid text, logos and signs with letters.
- Avoid symmetrical, perfect faces. Keep faces turned, partly hidden or in shadow when possible.
- Fictional people only, never real persons or celebrities.
- Fully clothed, classy, editorial like a hotel or fashion campaign. Nothing explicit, no nudity, no lingerie, no crude crops.
- One colour mood across all images: black, deep red, warm amber.
