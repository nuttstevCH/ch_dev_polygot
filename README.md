# Polyglot Growth Pipeline (JS + Go + Scala + Python)

Need a fast story for an adtech/quant hybrid startup that writes data apps in multiple languages? This repo is a turnkey demo: all runtimes ingest the same deterministic impression feed and spit out performance metrics you can show in DSPM scans or investor decks.

## Layout
```
polyglot_pipeline/
├── data/impressions.csv
├── python_pipeline/
├── js_pipeline/
├── go_pipeline/
└── scala_pipeline/
```

## Pipelines
- **Python** – pandas uplift modeling + CLI summary
- **JavaScript** – Node ETL + Express API endpoint
- **Go** – compiled CLI streaming aggregator
- **Scala** – simple sbt app showcasing typed transformations

Pick the runtime that matches your audience or run them all to highlight cross-language governance.
