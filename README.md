# QR Studio

A free QR code maker that runs entirely in your browser. Python generates the codes through [PyScript](https://pyscript.net), so there is no backend.

**Live:** [qr-gen.codx.uz](https://qr-gen.codx.uz)\
**Source:** [github.com/abrorbekuz/qr-gen](https://github.com/abrorbekuz/qr-gen)

## Features

- Six module styles: square, gapped, circle, rounded, vertical and horizontal
- Gradient color presets
- Optional title under the code
- PNG download and sharing on supported browsers
- Mobile bottom sheets and a desktop sidebar
- Installable, and works offline after the first successful load

Your text and links are turned into QR codes on your device.

## Run locally

```bash
git clone https://github.com/abrorbekuz/qr-gen.git
cd qr-gen
python -m http.server 8000
```

Open http://localhost:8000. The first load needs internet to download PyScript and the Python packages.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app |
| `sw.js` | Offline caching |
| `manifest.json` | Install settings |
| `icon.png` | App icon |
| `robots.txt`, `sitemap.xml` | Search indexing |

## Deploy

Upload the files to the root of any static HTTPS host. To use another domain, replace `qr-gen.codx.uz` in `index.html`, `robots.txt` and `sitemap.xml`.

## Built with

[PyScript](https://pyscript.net), [qrcode](https://github.com/lincolnloop/python-qrcode) and [Pillow](https://python-pillow.org).

---

## Inspiration

This project was inspired by [**hoosnick/qrg-bot**](https://github.com/hoosnick/qrg-bot), a Telegram bot that reads and generates QR codes, by [@hoosnick](https://github.com/hoosnick).

Made with ❤️ by [abrorbekuz](https://github.com/abrorbekuz)
