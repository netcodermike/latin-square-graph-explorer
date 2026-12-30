# Latin Square Graph Explorer

Trace grid symbols as colored edges between rows and columns.

[Open the web app](https://surfingcoder.com/apps/latin-square-graph-explorer/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python serve.py
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

Each symbol in cell (i,j) is an edge from row i to column j. A transversal becomes a matching with distinct edge colors. Parallel edges represent several symbols in one cell.

Inspired by Michael John Harris’s graduate proseminar, *On the Existence of Transversals in r-Multi Latin Squares* (2012).

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

Select a grid symbol to highlight its row–column edge. Set **Edge focus** to **All edges of selected symbol** to see the entire same-symbol matching.

## Matching conflicts by row

Inspect each row after releasing its matched edge. Count legal replacements that preserve the other rows, columns and symbols.

Run `node --test insight.test.mjs` for additional checks.

![Example of the new controls](docs/study.webp)
