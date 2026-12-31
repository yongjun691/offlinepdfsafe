# OfflinePDFSafe

Redact and merge PDFs in your browser. Files are processed on your device and are never uploaded.

Live site: https://offlinepdfsafe.com

## What it does

- **Redact:** draw boxes over private content, or let auto-detect find US Social Security numbers, email addresses, phone numbers and long card or account numbers.
- **Merge:** combine PDFs in any order, without re-compressing the pages.
- **Remove metadata:** clear the title, author, dates and software details.
- **Work offline:** a service worker caches the app, and the page says when you can disconnect.

## How redaction works

1. PDF.js draws the page at twice its normal size.
2. Every pixel inside a box is painted `#000000`. Boxes are rounded outwards to whole pixels.
3. The result is saved as a JPEG and placed in a new, empty PDF made with pdf-lib.

The new page never receives the original text, so there is nothing under the black areas to copy. With "Flatten all pages" off, only pages with boxes become images. The other pages are copied without annotations or unused image resources, because those can point at redacted content.

The main code is in `src/lib/pdfRedactor.ts`, `src/lib/piiPatterns.ts` and `src/lib/pdfMerger.ts`.

## Limitations

- Auto-detect matches text patterns. It misses names, addresses and text inside scanned images.
- Flattened pages can't be searched or read by a screen reader, and files can get larger.
- The width of a black box can hint at what it covers, so draw it wider than the text.
- Password-protected PDFs must be unlocked first.

Always check every page of the result before you share it.

## Network requests

The site is a static export with no server code. Google Analytics loads only if a measurement ID is set at build time **and** the visitor accepts analytics. Events contain a name only, never file names or document contents. Ads and an affiliate card are supported in the code but stay hidden until real IDs are configured.

## Run it locally

Requires Node.js 22.13 or later.

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `out/`, and `npm run preview` serves that folder at http://localhost:4173. Offline mode needs HTTPS or localhost.

Copy `.env.example` to `.env.production` to set the optional analytics and ad IDs.

## Host your own copy

Change the name, domain and contact address in `src/config/site.ts`, and the Worker name and domain in `wrangler.jsonc`. Review the privacy policy and terms too, since they describe offlinepdfsafe.com.

## Security

Found a way to recover redacted content? Please email contact@offlinepdfsafe.com instead of opening a public issue. Don't attach real private documents; a made-up file that shows the problem is enough.

## License

Copyright (C) 2026-2027 yongjun691

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License, version 3, as published by the Free Software Foundation. It comes with no warranty. See [LICENSE](LICENSE).

If you run a modified version as a website, the license requires you to offer its users the source code of that version.

Bundled third-party software keeps its own licenses. The build collects those texts in `third-party-licenses.txt`. The license does not cover the OfflinePDFSafe name or logo.
