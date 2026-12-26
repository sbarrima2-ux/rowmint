[![RowMint](cover.svg)](https://sbarrima2-ux.github.io/rowmint/)

# RowMint

Standardize headers, trim fields and remove duplicate records while preserving quoted commas.

**[Open demo ↗](https://sbarrima2-ux.github.io/rowmint/)** · [Sponsor this project](https://github.com/sbarrima2-ux/rowmint/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20RowMint.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/rowmint/issues/new)

## Try it

Comma-separated rows. Edit the built-in example, then select **Clean rows**.

```text
 Full Name , Joined , City 
 Mina ,2026/03/04,"Lyon, FR"
Sam,2026/12/01,Rabat
Mina,2026-03-04,"Lyon, FR"
```

Copy or download the result. Share copies the demo URL without your input. Processing runs entirely in your browser.

## How it works

Skips blank lines and checks YYYY/MM/DD and YYYY-MM-DD dates. Prefixing adds an apostrophe to formula-like values, including some phone numbers. Import untrusted cells as text.



## Develop

Open `index.html` directly or serve the directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/rowmint/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20RowMint.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [Gatecheck](https://sbarrima2-ux.github.io/gatecheck/) · [SourceNest](https://sbarrima2-ux.github.io/sourcenest/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)
