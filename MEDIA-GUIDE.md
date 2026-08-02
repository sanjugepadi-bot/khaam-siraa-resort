# Photography Status

Most of the site now uses the real photos supplied for Khaam Siraa Resort (in
`public/images/`): the river rope course, the lantern-lit boardwalk, the water play
area, the two riverside huts, and the banana-leaf dining spread. These appear across
the hero, About section, Experience cards, Gallery and two of the four Stay cards.

A handful of slots still don't have a matching real photo yet, so they render an
elegant labeled placeholder until you add the file — **no code changes needed**, just
drop a file with the exact name into `public/images/`.

| Filename (in `public/images/`) | Where it appears        | Shot guidance                              |
|----------------------------------|--------------------------|---------------------------------------------|
| `room-family-cottage.jpg`        | Stay card — Family Cottage | Interior of the family cottage              |
| `room-standard.jpg`              | Stay card — Standard Room | Interior of a standard riverside room        |

## Currently in use (already real photography)

| Filename | Source |
|---|---|
| `river-rope-course-wide.jpg` | Hero background, gallery |
| `river-rope-course-sunny.jpg` | Experience — Adventure, gallery |
| `boardwalk-lanterns.jpg` | About section, gallery |
| `river-wideview-dusk.jpg` | About floating card, Experience — Relaxation, Contact hero, gallery |
| `hut-riverside-1.jpg` | Experience — Getaway, Stay card 1, gallery |
| `hut-riverside-2.jpg` | Stay card 2, gallery |
| `dining-banana-leaf.jpg` | Experience — Dining, gallery |
| `water-park-inflatable.jpg` | Experience — Family Fun, gallery |

## About the photo enhancement

Every real photo above has been colour-graded and sharpened in place (contrast/levels
normalization, natural saturation lift, unsharp masking, mild JPEG-block smoothing,
high-quality Lanczos upscaling). Untouched originals are kept in `originals/` at the
project root in case you want to reprocess them differently later.

**Important — source resolution:** the copies you sent came through as WhatsApp
photos, and 6 of the 8 files were WhatsApp's compressed "thumbnail" size
(as small as 185×104px) rather than the full photo off the camera. No amount of
processing can add real detail that isn't in the source, so those 6 images will
look good at the card/gallery sizes they're used at on this site, but would look
soft if blown up much larger (e.g. as a full-width hero on a large monitor).
Only `boardwalk-lanterns.jpg` and `river-wideview-dusk.jpg` came through at a
decent size (826×1101) and hold up well even enlarged.

**If you can, resend the other 6 as "Documents" in WhatsApp (not "Photos")** —
that skips WhatsApp's recompression and preserves full camera resolution. Drop
the resends into `public/images/` under the same filenames and everything
upgrades automatically, no code changes.

## Recommendations for new photos

- **Format:** JPG or WEBP, sRGB color profile.
- **Minimum width:** 2000px for hero/banner images, 1200px for cards.
- **Aspect ratios:** cards are portrait (4:5) — keep the subject centered so it crops well.

Site copy, stay names, testimonials and FAQs can all be edited in `src/data/`.
