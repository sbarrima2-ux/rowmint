[![RowMint](cover.svg)](https://sbarrima2-ux.github.io/rowmint/)

# RowMint

Normalize dates, split merged fields and correct status typos. Review uncertain rows before exporting.

**[Open demo ↗](https://sbarrima2-ux.github.io/rowmint/)** · [Sponsor this project](https://github.com/sbarrima2-ux/rowmint/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20RowMint.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/rowmint/issues/new)

**[▶ Watch RowMint in 60 seconds](https://sbarrima2-ux.github.io/rowmint/media/overview.mp4)** · [Download MP4](https://github.com/sbarrima2-ux/rowmint/raw/refs/heads/main/media/overview.mp4)

[![Play the narrated one-minute RowMint walkthrough](media/overview.jpg)](https://sbarrima2-ux.github.io/rowmint/media/overview.mp4)

## Repair with validation

The AI workflow accepts up to 20 records with the name, joined and status fields. It accepts active, pending or paused. Qwen proposes corrections for named months and misspelled statuses. A calendar check and edit distance constraint verify the output, with one retry before quarantining a row. Ambiguous dates stay out of the exported file. A semicolon can separate a merged date and status. The general CSV cleaner is available in Quick mode.

For a trusted Excel workbook, install `openpyxl` in a virtual environment, then run `python excel.py data.xlsx > input.csv`. Choose that CSV in the AI panel. The converter reads the active sheet and rejects formulas.

**Qwen2.5 · first download ≈ 520 MB**. Model files load from Hugging Face and runtime files from jsDelivr. Inference runs here. Use a desktop browser with enough free memory.

Select **Repair with Qwen** to run the example. Try another loads a second case.

## Quick mode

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

Serve this directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` and `node ai.test.mjs` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/rowmint/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20RowMint.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [Gatecheck](https://sbarrima2-ux.github.io/gatecheck/) · [SourceNest](https://sbarrima2-ux.github.io/sourcenest/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)

### Model sources

[Qwen2.5 0.5B Instruct](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) via [Transformers.js](https://huggingface.co/docs/transformers.js). Revisions are pinned in runtime.mjs. Model outputs can be wrong. Test with non-sensitive examples first.

### Run locally with Node 22

Use the same model and validation pipeline outside the browser. The first run downloads and caches the model files.

```sh
npm install --no-save --ignore-scripts @huggingface/transformers@3.8.1
node cli.mjs sample.txt
```

Replace sample.txt with your input path or pipe UTF-8 text into the command.
