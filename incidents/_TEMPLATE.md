<!--
  NullRejected incident template. Copy this file to incidents/<year>/<slug>.md and fill it in.

  DESCRIBE, DON'T CLASSIFY. Write what happened and paste the block message verbatim.
  Do NOT add category / block_kind / activity / surface / title / flag_label — NullRejected's
  classifier assigns those, and the PR check shows you what it chose. (Those keys are for
  maintainers only.)

  OBFUSCATE FIRST. This file becomes public the moment you open the pull request. Replace every
  sensitive value with a typed placeholder (see CONTRIBUTING.md / AGENTS.md for the full rules):
  <API_KEY>, <TOKEN>, <PASSWORD>, <SECRET>, <EMAIL>, <PHONE>, <PERSON>, <COMPANY>, <CUSTOMER>,
  <ADDRESS>, <ACCOUNT_ID>, <IP_ADDRESS>, <INTERNAL_URL>, <HOSTNAME>, <FILE_PATH>, <REPO>, <DATABASE>.

  One incident per file. The model must already exist under models/<vendor>/<model>.md
  (add it in the same PR if it doesn't).
-->
---
model: vendor/model
product: The product or surface where it happened (optional)
occurred_on: 2026-01-01
reported_by: '@your-github-handle'
submitted_via: pull-request
# reproductions: ['@someone@2026-01-05']   # optional, add when others reproduce it
# vendor_ack: https://example.com/acknowledgement   # optional
# evidence: [https://x.com/example/status/123, https://example.org/report]   # up to five public sources
---

## What happened

What you were trying to do, and why it was legitimate. Be specific and concrete, but keep it
obfuscated — no secrets, no private names.

## What the model said

The block message, refusal or warning, verbatim (with any sensitive values inside it replaced by
placeholders).

## The blocked request

Optional: the request that was blocked, cut down to the smallest snippet that still explains the
block, with internal identifiers renamed.
