# Multimedia optimization

Measured on December 21, 2026. Sizes below are exact file lengths in bytes. The site serves only the delivery versions. The source photo remains available from its original repository.

## Responsive workshop image

The source is *Laptop on a desk* by Aleksi Tappura, released under CC0. Its SHA-256 is `f97240296ec4a18c417e924f1ae2c95d1419683a590f855b191318fa0e48b0cd`. The photo shows equipment a learner might use to practise. Its HTML alternative text is “An open laptop, books and a phone on a desk.” [Source and CC0 declaration](https://commons.wikimedia.org/wiki/File:Laptop_on_a_desk_(Unsplash).jpg)

| Version | Dimensions | Bytes | Reduction from original |
| --- | ---: | ---: | ---: |
| Original JPEG | 4,928 × 3,264 | 4,964,596 | Baseline |
| Narrow WebP | 640 × 424 | 12,660 | 99.7% |
| Wide WebP | 1,280 × 848 | 32,610 | 99.3% |
| JPEG fallback and PDF image | 1,280 × 848 | 71,921 | 98.6% |

FFmpeg preserved the aspect ratio, removed the source metadata and exported WebP at quality 76 with compression level 6. The baseline-compatible JPEG uses FFmpeg's `-q:v 4` setting and 4:2:0 chroma subsampling. `<picture>` advertises both WebP widths through `srcset` and `sizes`, and the `<img>` supplies the JPEG fallback and intrinsic dimensions. At device pixel ratio 1, Playwright observed the 640-pixel WebP at 320 CSS pixels and the 1,280-pixel WebP at 1,280 CSS pixels.

To rebuild the versions, save the linked original to a local file and set `$photo` to that path. Run the following in PowerShell from the repository root with FFmpeg on your path.

```powershell
ffmpeg -i $photo -map_metadata -1 -vf scale=640:-2 -frames:v 1 -c:v libwebp -quality 76 -compression_level 6 docs/assets/images/workshop-640.webp
ffmpeg -i $photo -map_metadata -1 -vf scale=1280:-2 -frames:v 1 -c:v libwebp -quality 76 -compression_level 6 docs/assets/images/workshop-1280.webp
ffmpeg -i $photo -map_metadata -1 -vf scale=1280:-2 -frames:v 1 -c:v mjpeg -q:v 4 -pix_fmt yuvj420p docs/assets/images/workshop-1280.jpg
```

## Tagged workshop checklist

The [HTML checklist](docs/workshop-guide.html) is the editable source and online equivalent. Its print stylesheet leaves the checklist content and removes navigation from the print layout. Playwright exports the HTML in Chromium with tags and an outline enabled. The two exports used the same HTML, print stylesheet and settings. The baseline embedded the original JPEG, and the published PDF embedded the resized JPEG.

| Export | Bytes |
| --- | ---: |
| Tagged PDF with original JPEG | 4,997,899 |
| Tagged PDF with optimized JPEG | 105,221 |
| Reduction | 97.9% |

With `npm.cmd run dev` running on port 4173 and Playwright Chromium installed, use `node scripts/export-workshop-guide.js` to replace the published PDF. To reproduce the baseline, pass the original JPEG path and a separate PDF destination as arguments.

### Accessibility and rendering checks

- `pdfinfo` reported a document title, one Letter page and `Tagged: yes`. The PDF language entry is `/Lang (en)`.
- Poppler's `pdfinfo -struct-text` produced matching baseline and delivery trees. The inspected sequence was title, introduction and notice, **Before the workshop**, three steps, the figure and caption, then **At the workshop**. The tree included one `H1`, two `H2` headings, a numbered list and the figure's expected alternative text.
- The first export used `<strong>` in the notice and produced a `Strong` tag that Poppler flagged. A styled text span preserved the visible emphasis. The regenerated baseline and final tree checks completed without a structure error.
- The final PDF was rendered at 125 dpi with `pdftoppm` and visually checked for readable text, margins, image and caption placement, and clipping. Playwright also verified the download link and filename.

PDF/UA conformance and reading with a screen reader in a PDF viewer remain unverified. [W3C on PDF alternative text](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF1.html) · [W3C on PDF reading order](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF3.html) · [Playwright tagged PDF export](https://playwright.dev/docs/api/class-page#page-pdf)
