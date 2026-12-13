# AGENTS.md — filing a NullRejected incident with a coding agent

You are helping someone file an AI guardrail false positive with
[NullRejected](https://nullrejected.org), the public record of over-refusals. Incidents live in this
repo (`tryDML/h0`) as Markdown files; a merged PR is published to the site.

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

Write **What happened** and the **verbatim block message**. Do **not** add any label field —
`category`, `block_kind`, `activity`, `surface`, `title`, `flag_label` are assigned by NullRejected's
classifier and are maintainer-only in this repo. Setting them will fail review.

## Steps

1. **Draft** the file from [`incidents/_TEMPLATE.md`](incidents/_TEMPLATE.md), obfuscated per the
   rules above. Add `models/<vendor>/<model>.md` if the model isn't in the registry yet.
2. **Get approval.** Show the person the finished, obfuscated file. Send nothing until they approve.
3. **Branch & place the file** with `gh`:
   ```bash
   gh repo fork tryDML/h0 --clone --remote   # if you don't have push access
   git checkout -b incident/<slug>
   # write incidents/<year>/<slug>.md (and any new models/<vendor>/<model>.md)
   ```
4. **Self-validate** before opening the PR (keyless; it only reads):
   ```bash
   jq -n --rawfile c incidents/<year>/<slug>.md --arg p incidents/<year>/<slug>.md \
     '{files:[{path:$p,content:$c,change:"added"}]}' \
   | curl -s -X POST https://nullrejected.org/api/validate -H 'content-type: application/json' -d @-
   ```
   Fix any `errors`. The response's `classification` shows the labels the site will assign.
5. **Open the PR:**
   ```bash
   gh pr create --repo tryDML/h0 --fill
   ```
6. **Reply** to the person with the PR URL and the classification NullRejected proposed.

If you have the NullRejected MCP tool `report_incident`, you may use it instead of steps 3–5 — it
performs the same obfuscation contract and opens the PR for you.
