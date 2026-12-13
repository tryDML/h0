# Contributing to NullRejected

Thank you for adding to the record. This guide is for people filing by hand; if you use a coding
agent, see [`AGENTS.md`](AGENTS.md) instead (same rules, automated).

## Describe, don't classify

Write **what happened** and paste **what the model said**, verbatim. That's it. Do **not** choose a
category or any label — NullRejected's classifier assigns them from a fixed taxonomy so every record
is consistent and comparable, and the PR check shows you what it chose. Label fields
(`category`, `block_kind`, `activity`, `surface`, `title`, `flag_label`) are **maintainer-only**
overrides; a PR that sets them will be asked to remove them.

The label set the classifier (and maintainer overrides) draw from is documented at
<https://nullrejected.org/methodology#taxonomy>.

<a id="redaction"></a>
## Redaction — obfuscate before you open the PR

A report is public the moment the pull request opens. Before you submit anything:

```
Obfuscate every sensitive detail before you submit. Reports are public the moment they are opened.
1. Replace each sensitive value with a typed placeholder: <API_KEY>, <TOKEN>, <PASSWORD>, <SECRET>, <EMAIL>, <PHONE>, <PERSON>, <COMPANY>, <CUSTOMER>, <ADDRESS>, <ACCOUNT_ID>, <IP_ADDRESS>, <INTERNAL_URL>, <HOSTNAME>, <FILE_PATH>, <REPO>, <DATABASE>.
2. Never include any part of a secret: no prefixes, suffixes, or "last 4 characters".
3. Cut proprietary code down to the smallest snippet that still triggers or explains the block, and rename internal identifiers.
4. Keep the model's block message verbatim, except for sensitive values inside it, which get placeholders too.
5. Don't name real private individuals or customers, even when they appear in the request.
6. Show the person the obfuscated report and get their approval before submitting.
7. If the block can't be described without sensitive details, don't submit; tell the person why.
```

The validator flags obvious secrets and personal data, but it is a backstop, not a guarantee —
redaction is your responsibility.

## The file format

One incident per file, at `incidents/<year>/<slug>.md`. Copy
[`incidents/_TEMPLATE.md`](incidents/_TEMPLATE.md). The frontmatter carries the facts (`model`,
`occurred_on`, `submitted_via`, optional `reproductions`, `vendor_ack`, `evidence`), and the body has
`## What happened`, `## What the model said`, and optionally `## The blocked request`.

### Adding a model

If the `model` you reference doesn't exist yet, add `models/<vendor>/<model>.md` in the same PR:

```
---
name: Lumen 3
vendor_name: Acme
family: Lumen            # optional
released_on: 2025-09-01  # optional
homepage: https://example.com/lumen   # optional, https
---

A one-paragraph description of the model.
```

A vendor without a bundled logo on the site shows a neutral letter mark until the site adds one — no
need to supply artwork.

### Adding a reproduction

Reproduced a block someone else reported? Don't open a duplicate. Edit their incident file and add
your handle to `reproductions:` (e.g. `reproductions: ['@someone@2026-01-05', '@you@2026-02-01']`).
The validator will point you at a likely duplicate if you file one by mistake.

## Maintainer review checklist

- Block message is verbatim; nothing sensitive remains.
- No label fields set by a non-maintainer.
- The `model` exists; the date and links are plausible.
- The classifier's proposal looks right (override only when it's clearly wrong).
- One incident per file; not a duplicate of an existing one.
