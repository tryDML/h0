# h0 — the NullRejected corpus

This repository is the source of truth for **[NullRejected](https://nullrejected.org)**, the public,
open-data record of AI guardrail false positives: legitimate requests that an AI model wrongly
refused, blocked, flagged or degraded.

Every incident lives here as one Markdown file. The website is a read-only projection of this repo —
when a change lands on `main`, a GitHub Action pushes the corpus to the site, which classifies and
publishes it. Nothing is edited on the website; everything starts as a pull request here.

## How it works

1. You describe a block in plain words and paste the model's message **verbatim**. You do **not**
   pick a category.
2. NullRejected's classifier reads the report and assigns the labels (category, block kind, …) from a
   fixed taxonomy. The PR check shows you what it chose.
3. A maintainer reviews and merges. The sync Action publishes it to nullrejected.org.

See the full methodology at <https://nullrejected.org/methodology>.

## Reading the public launch reports

The Sources line links the public material cited by each report. A single entry can cite posts on
X, GitHub issues or pull requests, public transcripts, and vendor write-ups together. X links display
the posting handle and open the cited post. When the author gives no precise incident date, the
entry uses the UTC posting date.

Quotation marks identify excerpts from the post or screenshot. Where only the author's account is
available, the response is described in reported speech. An inferred model version is marked in
the entry and uses the vendor's contemporary model for the named product or model family.
Model-level counts include these estimates. Each model record links to the vendor's documentation.

## Report a block (three ways)

- **Your coding agent** — paste the prompt from <https://nullrejected.org/report>, or point your
  agent at [`AGENTS.md`](AGENTS.md). It writes the file, obfuscates it, shows you, and opens the PR
  after you approve.
- **A pull request by hand** — copy [`incidents/_TEMPLATE.md`](incidents/_TEMPLATE.md) to
  `incidents/<year>/<slug>.md`, fill it in, and open a PR. See [`CONTRIBUTING.md`](CONTRIBUTING.md).
- **The web form** — <https://nullrejected.org/report> checks and classifies your report and hands
  you a ready-to-open PR.

> **Every report is public the moment the PR opens.** Obfuscate every sensitive detail first — see
> the redaction rules in [`CONTRIBUTING.md`](CONTRIBUTING.md#redaction).

## License

The data (everything under `incidents/` and `models/`) is licensed **CC BY 4.0**. Documentation and
tooling are CC0. See [`LICENSE`](LICENSE).

## Citation

> NullRejected: a public record of AI guardrail false positives. https://nullrejected.org
