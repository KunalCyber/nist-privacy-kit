[← Practitioner bundle](../README.md) &nbsp; / &nbsp; [Preview files](../previews/README.md)

# Offline reader

<a href="https://github.com/KunalCyber/nist-privacy-kit/archive/refs/heads/main.zip"><img src="../previews/ui/offline.png" alt="Download offline reader" width="227"></a>

The offline reader lets you consult the handbook, worksheets and posters together without an internet connection. The button above downloads the full repository. The smaller [practitioner kit](../kit/README.md) contains the four working files only.

1. Extract the full ZIP. Keep the `reader/` and `kit/` folders together.
2. Open `reader/index.html` in a desktop browser. Select a resource to read a page, search the handbook or inspect a worksheet.
3. To record an assessment, open the blank workbook from `kit/` in Excel and save a working copy. The browser shows a read-only preview.

The reader loads its fonts and previews locally. Links to outside publications require internet access.

## Source layout

| Path | Purpose |
| --- | --- |
| `index.html`, `style.css`, `reader.css` | Page, responsive layout and preview controls |
| `app.js` | Navigation, document search, zoom, workbook tabs and file links |
| `manifest.js` | File names, byte counts, checksums and page titles |
| `assets/` | Photography, typography and font licenses |
| `previews/` | Local page images, thumbnails, handbook search text and worksheet snapshots |
| `../kit/` | Original PDFs, Excel workbooks, four-file ZIP and hashes |
| `../previews/`, `../outcomes/` | GitHub galleries and searchable Markdown Field Guide |

To serve the reader locally, run the following from the repository root, then open <http://127.0.0.1:8000/reader/>. Serving just the reader directory would leave out the files.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

To verify the distributed files with Python 3, run the following command from the same directory.

```sh
python reader/verify.py
```

When replacing a document, update its preview, the manifest and the SHA-256 list together. The font licenses for [Archivo](assets/archivo-license.txt), [Inter](assets/inter-license.txt) and [Space Grotesk](assets/space-grotesk-license.txt) are included with the assets.
