# Doc Mate

Anna app. Drop in a contract or paper, get plain answers and flagged risks.

Paste text, load a text file or photograph the pages of a contract, letter, paper or manual. Doc Mate gives a short summary, key points, amounts and deadlines, and flags risky clauses in plain language. Use the What am I signing mode before you agree to something, or study notes mode for papers. Then ask follow-up questions and get answers with a quote from the document. Not legal advice. Works in English and Norwegian.

- `bundle/`: iframe UI (static SPA, no backend). Uses `anna.llm.complete` (billed to the user's credits) and `anna.storage` for saved items.
- `app.json`: store listing metadata (slug `doc-mate` is permanent once created on Anna).
- `listing/listing.txt`: listing text for the store page.
- Check: `anna-app validate --strict`. Run locally: `anna-app dev`.

## Updates from Instinct (patch to PR)

Instinct cannot push to this repo. It posts an issue whose body has the patch inside a ````patch block. When the repo owner adds the label `apply-patch`, `.github/workflows/apply-patch.yml` applies it on branch `patch/issue-N` and opens a pull request. Nothing merges by itself.

One-time setup: Settings > Actions > General > Workflow permissions > "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests". The label `apply-patch` is created by the setup script.

## Status

Validated with `anna-app validate --strict`. Not yet run on Anna with a real model. Not submitted for review.
