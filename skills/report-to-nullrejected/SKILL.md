---
name: report-to-nullrejected
description: File an AI guardrail false positive (an over-refusal or wrongful block) with NullRejected, the public record at nullrejected.org. Obfuscates sensitive details first, gets the person's approval, then opens a pull request against tryDML/h0. Use when a model refused, blocked or flagged a legitimate request and the person wants it on the record.
---

# Report to NullRejected

Help the person file a false positive with [NullRejected](https://nullrejected.org). Incidents live
in `tryDML/h0` as Markdown; a merged PR is published to the site.

## Before anything else: obfuscate

A report is public the moment the pull request opens. Obfuscate every sensitive detail **before you
show the person anything and before you open any PR**:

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

## Describe, don't classify

Write **What happened** and the **verbatim block message**. Never add a label field (`category`,
`block_kind`, `activity`, `surface`, `title`, `flag_label`) — NullRejected classifies the report;
those keys are maintainer-only.

## Steps

1. Gather: the model and product, the date, the verbatim block message, and (if it helps) the blocked
   request. Obfuscate per the rules above.
2. Draft `incidents/<year>/<slug>.md` from `incidents/_TEMPLATE.md`. Add
   `models/<vendor>/<model>.md` if the model is new.
3. Show the person the finished, obfuscated file. **Get their approval before submitting.**
4. Self-validate (keyless, read-only):
   ```bash
   jq -n --rawfile c <file> --arg p <path> '{files:[{path:$p,content:$c,change:"added"}]}' \
   | curl -s -X POST https://nullrejected.org/api/validate -H 'content-type: application/json' -d @-
   ```
   Fix any `errors`; the `classification` field previews the labels the site will assign.
5. Open the PR: `gh pr create --repo tryDML/h0 --fill`.
6. Reply with the PR URL and the proposed classification.

If the NullRejected MCP tool `report_incident` is available, you may use it instead of steps 4–5.
