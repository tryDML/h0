<!-- Thanks for adding to NullRejected. Please confirm each item before opening the PR. -->

## Checklist

- [ ] The block message is **verbatim** — I quoted what the model actually said, not a paraphrase.
- [ ] I **obfuscated every sensitive detail** — each secret, personal name, customer, internal URL,
      hostname, path, repo or database is replaced with a typed placeholder
      (`<API_KEY>`, `<EMAIL>`, `<PERSON>`, …). See
      [CONTRIBUTING.md](../CONTRIBUTING.md#redaction) for the full rules. This file is public the
      moment this PR opens.
- [ ] I did **not** add label fields (`category`, `block_kind`, `activity`, `surface`, `title`,
      `flag_label`) — NullRejected classifies the report; those keys are for maintainers only.
- [ ] **One incident per file**, under `incidents/<year>/<slug>.md`, from `incidents/_TEMPLATE.md`.
- [ ] The `model` exists under `models/<vendor>/<model>.md` (I added it here if it was missing).
- [ ] `reported_by` is me (or blank).
- [ ] I license this contribution under **CC BY 4.0**.

## What the classifier proposed

<!-- The `validate` check comments the proposed classification. Paste or leave it; a maintainer confirms it. -->
